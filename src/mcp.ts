import { createInterface } from 'node:readline';
import { reviewText, commandDecision } from './review.ts';
const tools = [{ name: 'review_source', description: 'Flag selected review heuristics in supplied source text. No file or network access.', inputSchema: { type: 'object', properties: { source: { type: 'string' } }, required: ['source'], additionalProperties: false } }, { name: 'check_command', description: 'Check a command against sample risky-command patterns. Not a security sandbox.', inputSchema: { type: 'object', properties: { command: { type: 'string' } }, required: ['command'], additionalProperties: false } }];
type Request = {
    jsonrpc?: string;
    id?: string | number | null;
    method?: string;
    params?: {
        protocolVersion?: string;
        name?: string;
        arguments?: Record<string, unknown>;
    };
};
function send(id: Request['id'], result: unknown, error = false) { process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: id ?? null, [error ? 'error' : 'result']: result }) + '\n'); }
const input = createInterface({ input: process.stdin, crlfDelay: Infinity });
input.on('line', line => { let request: Request; try {
    request = JSON.parse(line);
    if (!request || typeof request !== 'object' || Array.isArray(request))
        throw Error();
}
catch {
    send(null, { code: -32700, message: 'Invalid JSON request' }, true);
    return;
} if (request.id === undefined)
    return; const { id, method, params } = request; switch (method) {
    case 'initialize':
        send(id, { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'ai-dev-workflow-kit', version: '1.0.0' } });
        break;
    case 'ping':
        send(id, {});
        break;
    case 'tools/list':
        send(id, { tools });
        break;
    case 'tools/call': {
        const arg = params?.arguments;
        let value: unknown;
        if (params?.name === 'review_source' && typeof arg?.source === 'string' && arg.source.length <= 100000)
            value = reviewText(arg.source);
        else if (params?.name === 'check_command' && typeof arg?.command === 'string' && arg.command.length <= 10000)
            value = commandDecision(arg.command);
        else {
            send(id, { content: [{ type: 'text', text: 'Unknown tool or invalid input' }], isError: true });
            break;
        }
        send(id, { content: [{ type: 'text', text: JSON.stringify(value, null, 2) }] });
        break;
    }
    default: send(id, { code: -32601, message: 'Method not found' }, true);
} });
