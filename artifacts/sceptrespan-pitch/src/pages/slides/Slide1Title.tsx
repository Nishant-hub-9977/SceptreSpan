export default function Slide1Title() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-[#0B0F1A]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0F1A] via-[#0D1525] to-[#081018]" />

      <div className="absolute right-0 top-0 w-[42vw] h-full" style={{ opacity: 0.18 }}>
        <svg viewBox="0 0 640 900" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="320" cy="120" r="50" stroke="#00C4B4" strokeWidth="1.5" />
          <circle cx="320" cy="120" r="30" stroke="#00C4B4" strokeWidth="0.8" />
          <circle cx="500" cy="280" r="64" stroke="#00C4B4" strokeWidth="1.5" />
          <circle cx="500" cy="280" r="40" stroke="#00C4B4" strokeWidth="0.8" />
          <circle cx="300" cy="450" r="55" stroke="#00C4B4" strokeWidth="1.5" />
          <circle cx="300" cy="450" r="32" stroke="#00C4B4" strokeWidth="0.8" />
          <circle cx="160" cy="620" r="44" stroke="#00C4B4" strokeWidth="1.5" />
          <circle cx="160" cy="620" r="25" stroke="#00C4B4" strokeWidth="0.8" />
          <circle cx="460" cy="760" r="58" stroke="#00C4B4" strokeWidth="1.5" />
          <circle cx="460" cy="760" r="35" stroke="#00C4B4" strokeWidth="0.8" />
          <line x1="320" y1="170" x2="460" y2="216" stroke="#00C4B4" strokeWidth="1" />
          <line x1="500" y1="344" x2="360" y2="398" stroke="#00C4B4" strokeWidth="1" />
          <line x1="300" y1="505" x2="200" y2="576" stroke="#00C4B4" strokeWidth="1" />
          <line x1="204" y1="620" x2="402" y2="728" stroke="#00C4B4" strokeWidth="1" />
          <line x1="320" y1="170" x2="340" y2="395" stroke="#00C4B4" strokeWidth="0.5" strokeDasharray="4 6" />
          <circle cx="320" cy="120" r="5" fill="#00C4B4" />
          <circle cx="500" cy="280" r="7" fill="#00C4B4" />
          <circle cx="300" cy="450" r="6" fill="#00C4B4" />
          <circle cx="160" cy="620" r="5" fill="#00C4B4" />
          <circle cx="460" cy="760" r="7" fill="#00C4B4" />
        </svg>
      </div>

      <div className="relative z-10 flex items-center h-full">
        <div className="pl-[8vw] w-[56vw]">
          <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.22em] uppercase mb-[3.5vh]">
            Governed AI Command Bridge
          </div>

          <h1 className="font-display text-[7.5vw] font-extrabold text-[#F0EDE6] leading-[0.92] tracking-tight mb-[3vh]">
            Sceptre<span className="text-[#00C4B4]">Span</span>
          </h1>

          <div className="w-[10vw] h-[0.3vh] bg-[#00C4B4] mb-[4vh]" />

          <p className="font-display text-[2.2vw] text-[#6B7585] leading-relaxed mb-[5.5vh] font-normal">
            The governed execution layer for edge systems,
          </p>
          <p className="font-display text-[2.2vw] text-[#6B7585] leading-relaxed mb-[5.5vh] font-normal" style={{ marginTop: '-4.5vh' }}>
            robotics, and security operations.
          </p>

          <div className="flex items-center gap-[2.5vw]">
            <span className="font-body text-[1.5vw] text-[#F0EDE6]/40 tracking-[0.18em] uppercase">Edge</span>
            <span className="text-[#00C4B4]/35 text-[2vw]">·</span>
            <span className="font-body text-[1.5vw] text-[#F0EDE6]/40 tracking-[0.18em] uppercase">Robotics</span>
            <span className="text-[#00C4B4]/35 text-[2vw]">·</span>
            <span className="font-body text-[1.5vw] text-[#F0EDE6]/40 tracking-[0.18em] uppercase">Security Ops</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[4.5vh] left-[8vw] right-[8vw] flex items-center justify-between">
        <span className="font-body text-[1.5vw] text-[#6B7585]/50 tracking-[0.08em]">sceptrespan</span>
        <div className="flex items-center gap-[1vw]">
          <div className="w-[1.5vw] h-[0.15vh] bg-[#1F2D3D]" />
          <span className="font-body text-[1.5vw] text-[#6B7585]/35 tracking-[0.08em]">Simulator-first · Audit-secured · Hardware-gated</span>
        </div>
      </div>
    </div>
  );
}
