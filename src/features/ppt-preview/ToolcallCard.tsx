export interface ToolcallRow {
  tool: string
  status: string
  state?: 'pending' | 'active' | 'done'
}

export function ToolcallCard({ toolcalls }: { toolcalls: ToolcallRow[] }) {
  return (
    <div className="ppt-toolcall-card">
      {toolcalls.map((tc) => (
        <div
          key={tc.tool}
          className={`ppt-toolcall-card__row${tc.state ? ` ppt-toolcall-card__row--${tc.state}` : ''}`}
        >
          <span className="ppt-toolcall-card__tool">{tc.tool}</span>
          <span className="ppt-toolcall-card__sep">|</span>
          <span className="ppt-toolcall-card__status">{tc.status}</span>
        </div>
      ))}
    </div>
  )
}
