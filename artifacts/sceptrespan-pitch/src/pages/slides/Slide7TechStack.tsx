export default function Slide7TechStack() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-[#0B0F1A]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F1A] via-[#0C1220] to-[#0B0F1A]" />

      <div className="relative z-10 flex flex-col h-full px-[7vw] pt-[6vh] pb-[5vh]">
        <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.22em] uppercase mb-[2vh]">
          Technology
        </div>
        <h2 className="font-display font-bold text-[#F0EDE6] leading-tight tracking-tight mb-[5vh]" style={{ fontSize: '3.2vw' }}>
          Built on a production-grade stack.
        </h2>

        <div className="flex gap-[3vw] flex-1">
          <div className="flex-1 flex flex-col">
            <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.18em] uppercase mb-[3vh] pb-[1.5vh] border-b border-[#1F2D3D]">
              Frontend / UX
            </div>
            <div className="flex flex-col gap-[2.5vh]">
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.5vh]" style={{ fontSize: '2.3vw' }}>React 19 + TypeScript</div>
                <div className="font-display text-[#6B7585]" style={{ fontSize: '2vw' }}>Component-based UI, strict typing</div>
              </div>
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.5vh]" style={{ fontSize: '2.3vw' }}>Tailwind CSS v4</div>
                <div className="font-display text-[#6B7585]" style={{ fontSize: '2vw' }}>CSS-first utility design system</div>
              </div>
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.5vh]" style={{ fontSize: '2.3vw' }}>Vite + shadcn/ui</div>
                <div className="font-display text-[#6B7585]" style={{ fontSize: '2vw' }}>Fast build, accessible component library</div>
              </div>
            </div>
          </div>

          <div className="w-[0.1vw] bg-[#1F2D3D]" />

          <div className="flex-1 flex flex-col">
            <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.18em] uppercase mb-[3vh] pb-[1.5vh] border-b border-[#1F2D3D]">
              Infrastructure / Auth
            </div>
            <div className="flex flex-col gap-[2.5vh]">
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.5vh]" style={{ fontSize: '2.3vw' }}>Replit + Express 5</div>
                <div className="font-display text-[#6B7585]" style={{ fontSize: '2vw' }}>Hosted API server, Drizzle + PostgreSQL</div>
              </div>
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.5vh]" style={{ fontSize: '2.3vw' }}>Replit Auth (OIDC)</div>
                <div className="font-display text-[#6B7585]" style={{ fontSize: '2vw' }}>Operator-scoped authenticated sessions</div>
              </div>
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.5vh]" style={{ fontSize: '2.3vw' }}>PostgreSQL + Drizzle</div>
                <div className="font-display text-[#6B7585]" style={{ fontSize: '2vw' }}>Persistent audit trail and share tokens</div>
              </div>
            </div>
          </div>

          <div className="w-[0.1vw] bg-[#1F2D3D]" />

          <div className="flex-1 flex flex-col">
            <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.18em] uppercase mb-[3vh] pb-[1.5vh] border-b border-[#1F2D3D]">
              AI / Command Engine
            </div>
            <div className="flex flex-col gap-[2.5vh]">
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.5vh]" style={{ fontSize: '2.3vw' }}>Google AI Studio</div>
                <div className="font-display text-[#6B7585]" style={{ fontSize: '2vw' }}>Gemini-ready NLP parser, hot-swappable</div>
              </div>
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.5vh]" style={{ fontSize: '2.3vw' }}>Deterministic Fallback</div>
                <div className="font-display text-[#6B7585]" style={{ fontSize: '2vw' }}>Keyword-based parser, zero AI dependency</div>
              </div>
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.5vh]" style={{ fontSize: '2.3vw' }}>Immutable Audit Trail</div>
                <div className="font-display text-[#6B7585]" style={{ fontSize: '2vw' }}>Shareable read-only snapshots, 24 h tokens</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[4.5vh] left-[7vw]">
        <span className="font-body text-[1.5vw] text-[#6B7585]/40 tracking-[0.08em]">sceptrespan</span>
      </div>
    </div>
  );
}
