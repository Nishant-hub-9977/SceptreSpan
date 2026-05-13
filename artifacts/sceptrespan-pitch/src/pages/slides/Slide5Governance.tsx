export default function Slide5Governance() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-[#0B0F1A]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0F1A] via-[#0C1220] to-[#0B0F1A]" />

      <div className="relative z-10 flex flex-col h-full px-[7vw] pt-[6vh] pb-[5vh]">
        <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.22em] uppercase mb-[2vh]">
          Six-Article Governance Gate
        </div>
        <h2 className="font-display font-bold text-[#F0EDE6] leading-tight tracking-tight mb-[4vh]" style={{ fontSize: '3.2vw' }}>
          Every command is evaluated against six articles.
        </h2>

        <div className="grid grid-cols-3 gap-[2vw] flex-1">
          <div className="bg-[#111827] border border-[#1F2D3D] rounded-xl p-[2.2vw] flex flex-col">
            <div className="font-body text-[3vw] font-medium text-[#00C4B4] mb-[1.5vh] leading-none">01</div>
            <div className="font-display font-semibold text-[#F0EDE6] mb-[1.5vh]" style={{ fontSize: '2.2vw' }}>Identity</div>
            <p className="font-display text-[#6B7585] leading-snug mt-auto" style={{ fontSize: '2vw' }}>Caller origin is verified and logged before any action</p>
          </div>

          <div className="bg-[#111827] border border-[#1F2D3D] rounded-xl p-[2.2vw] flex flex-col">
            <div className="font-body text-[3vw] font-medium text-[#00C4B4] mb-[1.5vh] leading-none">02</div>
            <div className="font-display font-semibold text-[#F0EDE6] mb-[1.5vh]" style={{ fontSize: '2.2vw' }}>Authority</div>
            <p className="font-display text-[#6B7585] leading-snug mt-auto" style={{ fontSize: '2vw' }}>Permission scope is checked before execution opens</p>
          </div>

          <div className="bg-[#111827] border border-[#1F2D3D] rounded-xl p-[2.2vw] flex flex-col">
            <div className="font-body text-[3vw] font-medium text-[#00C4B4] mb-[1.5vh] leading-none">03</div>
            <div className="font-display font-semibold text-[#F0EDE6] mb-[1.5vh]" style={{ fontSize: '2.2vw' }}>Time</div>
            <p className="font-display text-[#6B7585] leading-snug mt-auto" style={{ fontSize: '2vw' }}>Temporal bounds are established and enforced per session</p>
          </div>

          <div className="bg-[#111827] border border-[#1F2D3D] rounded-xl p-[2.2vw] flex flex-col">
            <div className="font-body text-[3vw] font-medium text-[#00C4B4] mb-[1.5vh] leading-none">04</div>
            <div className="font-display font-semibold text-[#F0EDE6] mb-[1.5vh]" style={{ fontSize: '2.2vw' }}>Results</div>
            <p className="font-display text-[#6B7585] leading-snug mt-auto" style={{ fontSize: '2vw' }}>Expected outcomes are declared in advance of execution</p>
          </div>

          <div className="bg-[#111827] border border-[#1F2D3D] rounded-xl p-[2.2vw] flex flex-col">
            <div className="font-body text-[3vw] font-medium text-[#00C4B4] mb-[1.5vh] leading-none">05</div>
            <div className="font-display font-semibold text-[#F0EDE6] mb-[1.5vh]" style={{ fontSize: '2.2vw' }}>Errors</div>
            <p className="font-display text-[#6B7585] leading-snug mt-auto" style={{ fontSize: '2vw' }}>Failure states are anticipated and bounded before running</p>
          </div>

          <div className="bg-[#111827] border border-[#00C4B4]/25 rounded-xl p-[2.2vw] flex flex-col">
            <div className="font-body text-[3vw] font-medium text-[#00C4B4] mb-[1.5vh] leading-none">06</div>
            <div className="font-display font-semibold text-[#F0EDE6] mb-[1.5vh]" style={{ fontSize: '2.2vw' }}>Boundaries</div>
            <p className="font-display text-[#6B7585] leading-snug mt-auto" style={{ fontSize: '2vw' }}>Hardware access is explicitly gated at the adapter layer</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[4.5vh] left-[7vw]">
        <span className="font-body text-[1.5vw] text-[#6B7585]/40 tracking-[0.08em]">sceptrespan</span>
      </div>
    </div>
  );
}
