#!/usr/bin/env python3
"""
Pilot for a program in a pseudo-terminal of a fixed size: sends the keys of a scenario and records
the raw output with the time of every chunk, plus the marked moments ("snap") for the renderer.

  drive.py --cols 80 --rows 30 --steps steps.json --out raw.json -- <command> [args...]

Steps (a JSON list), as in scenarios.ts:
  {"wait": "regex", "timeout": s}   the ANSI-stripped output since the previous step matches
  {"type": "text"}                  characters one by one (25 ms apart), then Enter
  {"send": "raw"}                   bytes as they are
  {"sleep": ms}
  {"exit": s}                       the program ends within s seconds
  {"snap": "name"}                  mark: bytes received so far and the time
The environment is whatever the caller passes (TERM, COLORTERM, XDG_CONFIG_HOME, ...).
"""
import argparse
import base64
import fcntl
import json
import os
import pty
import re
import select
import signal
import struct
import sys
import termios
import time

ANSI = re.compile(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b\][^\x07]*\x07|\x1b[78]")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--cols", type=int, default=80)
    ap.add_argument("--rows", type=int, default=30)
    ap.add_argument("--steps", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--cwd", default=None)
    ap.add_argument("--hard-timeout", type=float, default=180.0)
    ap.add_argument("cmd", nargs=argparse.REMAINDER)
    a = ap.parse_args()
    cmd = a.cmd[1:] if a.cmd and a.cmd[0] == "--" else a.cmd
    steps = json.load(open(a.steps))

    pid, fd = pty.fork()
    if pid == 0:
        fcntl.ioctl(0, termios.TIOCSWINSZ, struct.pack("HHHH", a.rows, a.cols, 0, 0))
        if a.cwd:
            os.chdir(a.cwd)
        os.execvp(cmd[0], cmd)
    fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", a.rows, a.cols, 0, 0))

    t0 = time.monotonic()
    events = []  # [t, base64]
    snaps = []
    raw = bytearray()
    exit_status = {"code": None}

    def now() -> float:
        return time.monotonic() - t0

    def pump(timeout: float) -> bool:
        """Read what is available (waiting up to timeout); False when the program closed the terminal."""
        r, _, _ = select.select([fd], [], [], timeout)
        if not r:
            return True
        try:
            data = os.read(fd, 65536)
        except OSError:
            return False
        if not data:
            return False
        events.append([round(now(), 3), base64.b64encode(data).decode()])
        raw.extend(data)
        return True

    def reap(block: bool = False) -> None:
        if exit_status["code"] is not None:
            return
        try:
            p, st = os.waitpid(pid, 0 if block else os.WNOHANG)
        except ChildProcessError:
            exit_status["code"] = -1
            return
        if p:
            exit_status["code"] = os.waitstatus_to_exitcode(st)

    mark = 0
    alive = True
    failure = None

    def pump_for(seconds: float) -> None:
        nonlocal alive
        end = time.monotonic() + seconds
        while alive and time.monotonic() < end:
            alive = pump(min(0.05, max(0.0, end - time.monotonic())))

    for n, step in enumerate(steps):
        if now() > a.hard_timeout:
            failure = f"hard timeout before step {n}: {step}"
            break
        if "wait" in step:
            rx = re.compile(step["wait"])
            limit = time.monotonic() + float(step.get("timeout", 30))
            while True:
                text = ANSI.sub("", raw.decode("utf-8", "replace")).replace("\r", "")
                m = rx.search(text, mark)
                if m:
                    mark = m.end()  # the next wait starts after this match
                    break
                if not alive or time.monotonic() > limit:
                    failure = f"step {n} {step}: not seen (alive={alive}); last output: {text[-300:]!r}"
                    break
                alive = pump(0.05)
            if failure:
                break
        elif "type" in step:
            for ch in step["type"]:
                os.write(fd, ch.encode())
                pump_for(0.025)
            os.write(fd, b"\r")
            pump_for(0.05)
        elif "send" in step:
            os.write(fd, step["send"].encode())
            pump_for(0.05)
        elif "sleep" in step:
            pump_for(step["sleep"] / 1000.0)
        elif "snap" in step:
            snaps.append({"name": step["snap"], "t": round(now(), 3), "bytes": len(raw)})
        elif "exit" in step:
            limit = time.monotonic() + float(step["exit"])
            while time.monotonic() < limit and alive:
                alive = pump(0.05)
            reap()
            if exit_status["code"] is None:
                time.sleep(0.2)
                reap()

    if failure:
        sys.stderr.write(f"drive.py: {failure}\n")
        try:
            os.kill(pid, signal.SIGTERM)
        except ProcessLookupError:
            pass
        pump_for(0.3)
    reap()
    if exit_status["code"] is None:
        try:
            os.kill(pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
        reap(block=True)

    json.dump(
        {"cols": a.cols, "rows": a.rows, "events": events, "snaps": snaps, "bytes": len(raw), "exit": exit_status["code"], "failure": failure},
        open(a.out, "w"),
    )
    return 1 if failure else 0


if __name__ == "__main__":
    sys.exit(main())
