export default function Slide2Problem() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-[#0B0F1A]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F1A] via-[#0B0F1A] to-[#0D1322]" />

      <div className="absolute left-0 top-0 w-[0.4vw] h-full bg-[#00C4B4]" style={{ opacity: 0.6 }} />

      <div className="relative z-10 flex flex-col justify-center h-full pl-[10vw] pr-[10vw]">
        <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.22em] uppercase mb-[4vh]">
          The Challenge
        </div>

        <h2 className="font-display font-extrabold text-[#F0EDE6] leading-[1.1] tracking-tight mb-[6vh]" style={{ fontSize: '4.2vw', textWrap: 'balance' }}>
          AI agents generate commands faster than humans can safely verify them.
        </h2>

        <div className="w-[8vw] h-[0.25vh] bg-[#1F2D3D] mb-[6vh]" />

        <div className="flex gap-[3vw]">
          <div className="flex-1 bg-[#111827] border border-[#1F2D3D] rounded-lg p-[2.5vw]">
            <div className="font-body text-[1.5vw] text-[#E05252] tracking-[0.15em] uppercase mb-[1.5vh]">Unverified Execution</div>
            <p className="font-display text-[2vw] text-[#6B7585] leading-snug font-normal">Commands reach hardware without governance checks</p>
          </div>
          <div className="flex-1 bg-[#111827] border border-[#1F2D3D] rounded-lg p-[2.5vw]">
            <div className="font-body text-[1.5vw] text-[#E8A445] tracking-[0.15em] uppercase mb-[1.5vh]">Audit Gaps</div>
            <p className="font-display text-[2vw] text-[#6B7585] leading-snug font-normal">No immutable record of what was decided and why</p>
          </div>
          <div className="flex-1 bg-[#111827] border border-[#1F2D3D] rounded-lg p-[2.5vw]">
            <div className="font-body text-[1.5vw] text-[#E05252] tracking-[0.15em] uppercase mb-[1.5vh]">Hardware Risk</div>
            <p className="font-display text-[2vw] text-[#6B7585] leading-snug font-normal">Direct AI-to-device execution with no boundary layer</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[4.5vh] left-[10vw]">
        <span className="font-body text-[1.5vw] text-[#6B7585]/40 tracking-[0.08em]">sceptrespan</span>
      </div>
    </div>
  );
}
