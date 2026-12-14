// PreToolUse hook: refuses `rm -rf /` and `rm -rf ~`. Input: the tool call as JSON on stdin.
// Exit code 2 blocks the call; what is written on stderr goes to the model as the reason.
let input = '';
process.stdin.on('data', (d) => (input += d));
process.stdin.on('end', () => {
    const command = JSON.parse(input || '{}').tool_input?.command ?? '';
    if (/\brm\s+-[a-z]*r[a-z]*f?\s+(\/|~)(\s|$)/.test(command)) {
        process.stderr.write('esempio: refusing to delete the whole disk or home folder.\n');
        process.exit(2);
    }
});
