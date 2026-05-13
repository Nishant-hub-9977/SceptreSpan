export default function Slide3Solution() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-[#0B0F1A]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0F1A] via-[#0C1220] to-[#0B0F1A]" />

      <div className="relative z-10 flex flex-col justify-center h-full px-[6vw]">
        <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.22em] uppercase mb-[2.5vh]">
          The Governed Pipeline
        </div>
        <h2 className="font-display font-bold text-[#F0EDE6] leading-tight tracking-tight mb-[6vh]" style={{ fontSize: '3.5vw' }}>
          Every command follows the same governed path.
        </h2>

        <div className="flex items-center gap-0 w-full">
          <div className="flex flex-col items-center bg-[#1A2235] border border-[#1F2D3D] rounded-xl p-[2vw]" style={{ width: '16vw', minHeight: '22vh' }}>
            <div className="font-body text-[1.5vw] text-[#00C4B4] mb-[1.5vh] tracking-[0.12em]">01</div>
            <div className="font-display font-semibold text-[#F0EDE6] mb-[1.5vh]" style={{ fontSize: '2.2vw' }}>Parser</div>
            <div className="font-display text-[#6B7585] text-center leading-snug" style={{ fontSize: '1.7vw' }}>AI + deterministic NLP intent classifier</div>
          </div>

          <div className="flex items-center justify-center" style={{ width: '5.6vw' }}>
            <div className="w-full h-[0.2vh] bg-[#00C4B4]/40" />
            <div className="text-[#00C4B4] text-[1.8vw]" style={{ marginLeft: '-0.3vw' }}>&#9658;</div>
          </div>

          <div className="flex flex-col items-center bg-[#1A2235] border border-[#00C4B4]/30 rounded-xl p-[2vw]" style={{ width: '16vw', minHeight: '22vh' }}>
            <div className="font-body text-[1.5vw] text-[#00C4B4] mb-[1.5vh] tracking-[0.12em]">02</div>
            <div className="font-display font-semibold text-[#F0EDE6] mb-[1.5vh]" style={{ fontSize: '2.2vw' }}>Governance</div>
            <div className="font-display text-[#6B7585] text-center leading-snug" style={{ fontSize: '1.7vw' }}>Six-article safety gate validation</div>
          </div>

          <div className="flex items-center justify-center" style={{ width: '5.6vw' }}>
            <div className="w-full h-[0.2vh] bg-[#00C4B4]/40" />
            <div className="text-[#00C4B4] text-[1.8vw]" style={{ marginLeft: '-0.3vw' }}>&#9658;</div>
          </div>

          <div className="flex flex-col items-center bg-[#1A2235] border border-[#1F2D3D] rounded-xl p-[2vw]" style={{ width: '16vw', minHeight: '22vh' }}>
            <div className="font-body text-[1.5vw] text-[#00C4B4] mb-[1.5vh] tracking-[0.12em]">03</div>
            <div className="font-display font-semibold text-[#F0EDE6] mb-[1.5vh]" style={{ fontSize: '2.2vw' }}>Simulator</div>
            <div className="font-display text-[#6B7585] text-center leading-snug" style={{ fontSize: '1.7vw' }}>Virtual device twin executes first</div>
          </div>

          <div className="flex items-center justify-center" style={{ width: '5.6vw' }}>
            <div className="w-full h-[0.2vh] bg-[#00C4B4]/40" />
            <div className="text-[#00C4B4] text-[1.8vw]" style={{ marginLeft: '-0.3vw' }}>&#9658;</div>
          </div>

          <div className="flex flex-col items-center bg-[#1A2235] border border-[#1F2D3D] rounded-xl p-[2vw]" style={{ width: '16vw', minHeight: '22vh' }}>
            <div className="font-body text-[1.5vw] text-[#00C4B4] mb-[1.5vh] tracking-[0.12em]">04</div>
            <div className="font-display font-semibold text-[#F0EDE6] mb-[1.5vh]" style={{ fontSize: '2.2vw' }}>Audit Trail</div>
            <div className="font-display text-[#6B7585] text-center leading-snug" style={{ fontSize: '1.7vw' }}>Immutable decision record logged</div>
          </div>

          <div className="flex items-center justify-center" style={{ width: '5.6vw' }}>
            <div className="w-full h-[0.2vh] bg-[#00C4B4]/40" />
            <div className="text-[#00C4B4] text-[1.8vw]" style={{ marginLeft: '-0.3vw' }}>&#9658;</div>
          </div>

          <div className="flex flex-col items-center bg-[#1A2235] border border-[#1F2D3D] rounded-xl p-[2vw]" style={{ width: '16vw', minHeight: '22vh' }}>
            <div className="font-body text-[1.5vw] text-[#00C4B4] mb-[1.5vh] tracking-[0.12em]">05</div>
            <div className="font-display font-semibold text-[#F0EDE6] mb-[1.5vh]" style={{ fontSize: '2.2vw' }}>Hardware</div>
            <div className="font-display text-[#6B7585] text-center leading-snug" style={{ fontSize: '1.7vw' }}>Gated adapter boundary layer</div>
          </div>
        </div>

        <div className="mt-[5vh] flex items-center gap-[3vw]">
          <div className="flex items-center gap-[1vw]">
            <div className="w-[1.2vw] h-[1.2vw] rounded-full bg-[#4CAF7C]/20 border border-[#4CAF7C]/40" />
            <span className="font-body text-[1.5vw] text-[#6B7585] tracking-[0.08em]">Approved commands execute in simulation</span>
          </div>
          <div className="flex items-center gap-[1vw]">
            <div className="w-[1.2vw] h-[1.2vw] rounded-full bg-[#E05252]/20 border border-[#E05252]/40" />
            <span className="font-body text-[1.5vw] text-[#6B7585] tracking-[0.08em]">Blocked commands are logged with article verdicts</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[4.5vh] left-[6vw]">
        <span className="font-body text-[1.5vw] text-[#6B7585]/40 tracking-[0.08em]">sceptrespan</span>
      </div>
    </div>
  );
}
