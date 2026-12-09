import { commandDecision } from './review.ts';
let input = '';
for await (const chunk of process.stdin)
    input += chunk;
try {
    const event = JSON.parse(input);
    if (event.tool_name === 'Bash' && typeof event.tool_input?.command === 'string') {
        const decision = commandDecision(event.tool_input.command);
        if (!decision.allowed) {
            console.error(decision.reason);
            process.exitCode = 2;
        }
    }
}
catch {
    console.error('Invalid hook payload; refusing to proceed.');
    process.exitCode = 2;
}
