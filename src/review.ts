export type Finding = {
    line: number;
    rule: string;
    message: string;
};
export function reviewText(source: string): Finding[] { const findings: Finding[] = []; source.split(/\r?\n/).forEach((line, i) => { const add = (rule: string, message: string) => findings.push({ line: i + 1, rule, message }); if (/\bconsole\.log\s*\(/.test(line))
    add('debug-log', 'Review debug logging before merge.'); if (/\b(TODO|FIXME)\b/.test(line))
    add('follow-up', 'Track or resolve the follow-up.'); if (/\bany\b/.test(line) && /[:<]\s*any\b/.test(line))
    add('explicit-any', 'Prefer a specific type or unknown with narrowing.'); if (/dangerouslySetInnerHTML/.test(line))
    add('html-injection', 'Verify HTML is sanitized at a trusted boundary.'); }); return findings; }
export function commandDecision(command: string): {
    allowed: boolean;
    reason: string;
} { if (/(?:^|[;&|\s])(?:sudo|rm\s+[^\n]*-[^\n]*r[^\n]*f|git\s+(?:push\s+[^\n]*--force|reset\s+--hard)|(?:npm|pnpm|yarn)\s+publish)\b/i.test(command))
    return { allowed: false, reason: 'Potentially destructive or publishing command; request manual review.' }; return { allowed: true, reason: 'No configured high-risk pattern matched.' }; }
