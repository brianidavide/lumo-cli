import { describe, expect, it } from 'vitest';

import { crontabWith, cronToOnCalendar, parseCron, type Schedule } from '../src/cli/schedule.js';

const s = (id: string, cron: string): Schedule => ({ id, name: id, cron, prompt: 'p', cwd: '/w', mode: 'auto-edit', notify: false, createdAt: 'x' });

describe('schedules', () => {
    it('accepts cron fields and aliases, refuses the rest', () => {
        expect(parseCron('0  9 * *   1-5')).toBe('0 9 * * 1-5');
        expect(parseCron('@daily')).toBe('0 0 * * *');
        expect(parseCron('*/15 * * * *')).toBe('*/15 * * * *');
        expect(() => parseCron('0 9 * *')).toThrow(/5 fields/);
        expect(() => parseCron('61 * * * *')).toThrow(/out of range/);
        expect(() => parseCron('0 9 * * MON')).toThrow(/not a cron field/);
    });

    it('turns cron into systemd OnCalendar', () => {
        expect(cronToOnCalendar('0 9 * * 1-5')).toBe('Mon..Fri *-*-* 09:00:00');
        expect(cronToOnCalendar('*/15 * * * *')).toBe('*-*-* *:00/15:00');
        expect(cronToOnCalendar('30 8,18 1 * *')).toBe('*-*-01 08,18:30:00');
        expect(cronToOnCalendar('0 0 * * 0')).toBe('Sun *-*-* 00:00:00');
        expect(cronToOnCalendar('0 7 * 6-8 6,0')).toBe('Sat,Sun *-06..08-* 07:00:00');
    });

    it('rewrites only its own block of the crontab', () => {
        const mine = 'MAILTO=me\n0 1 * * * backup.sh\n';
        const added = crontabWith(mine, [s('ab12', '0 9 * * 1-5')], ['/usr/bin/node', '/opt/lumo cli/main.js'], { PATH: '/usr/bin' });
        expect(added).toBe(
            "MAILTO=me\n0 1 * * * backup.sh\n# lumo-cli schedules: begin (managed by lumo-cli schedule)\n0 9 * * 1-5 PATH=/usr/bin /usr/bin/node '/opt/lumo cli/main.js' schedule run ab12 >/dev/null 2>&1\n# lumo-cli schedules: end\n"
        );
        expect(crontabWith(added, [], ['x'], {})).toBe(mine);
    });
});
