export type Line = [kind: 'cmd' | 'ok' | 'no' | 'dim' | 'exp', text: string];

/** Lines past `shown` keep their space, so replaying never moves the page. */
export function CodeLines({ lines, shown = lines.length }: { lines: Line[]; shown?: number }) {
  return lines.map(([kind, text], i) => (
    <span key={i} className={kind} style={i < shown ? undefined : { visibility: 'hidden' }}>
      {text + '\n'}
    </span>
  ));
}
