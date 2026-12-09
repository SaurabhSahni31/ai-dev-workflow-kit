# AI Dev Workflow Kit

A local-first toolkit for AI-assisted engineering: a Claude Code review subagent, test skill, command policy hook, and a small MCP server exposing deterministic review checks.

Independent, AI-assisted portfolio project using original implementation and synthetic examples. It does not contain employer source code or customer data.

## Quick start

Requires Node.js 22.16+.

```sh
npm test
```

## Components

- `.claude/agents/frontend-reviewer.md`: read-only review subagent instructions.
- `.claude/skills/test-plan/SKILL.md`: focused regression-test workflow.
- `.claude/settings.json`: example Bash pre-tool-use policy hook.
- `.mcp.json`: local stdio MCP server registration (run the client from this repository root).
- `src/review.ts`: deterministic, dependency-free review heuristics.
- `src/mcp.ts`: JSON-RPC stdio server implementing initialization, discovery and tool calls for MCP protocol 2024-11-05.
- `.github/workflows/ci.yml`: automated test workflow.

## Try without an AI subscription

```sh
npm test
node --experimental-strip-types src/mcp.ts
```

Send one JSON request per line to the server, for example:

```json
{"jsonrpc":"2.0","id":1,"method":"tools/list"}
```

## Limitations

The review rules and command hook are illustrative regex heuristics, not a secure sandbox, comprehensive static analyzer or shell parser. They can miss risky operations and flag harmless ones. Keep human review and platform permissions enabled. MCP integration tests exercise local JSON-RPC; actual Claude Code client integration requires local verification and approval of project settings. No model credentials or external API calls are needed to run the tests. No autonomous releases are configured.
