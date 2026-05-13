export default function Slide8Impact() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-[#0B0F1A]">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg, #0B0F1A 0%, #0D1628 45%, #081018 100%)' }} />

      <div className="absolute top-0 left-0 right-0 h-[0.4vh] bg-[#00C4B4]" style={{ opacity: 0.7 }} />

      <div className="absolute right-0 top-0 w-[35vw] h-full" style={{ opacity: 0.06 }}>
        <svg viewBox="0 0 560 900" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="280" cy="200" r="160" stroke="#00C4B4" strokeWidth="1" />
          <circle cx="280" cy="200" r="100" stroke="#00C4B4" strokeWidth="1" />
          <circle cx="280" cy="200" r="50" stroke="#00C4B4" strokeWidth="1" />
          <circle cx="280" cy="600" r="180" stroke="#00C4B4" strokeWidth="1" />
          <circle cx="280" cy="600" r="110" stroke="#00C4B4" strokeWidth="1" />
          <line x1="280" y1="40" x2="280" y2="780" stroke="#00C4B4" strokeWidth="0.5" />
          <line x1="100" y1="200" x2="460" y2="200" stroke="#00C4B4" strokeWidth="0.5" />
          <line x1="100" y1="600" x2="460" y2="600" stroke="#00C4B4" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col justify-center h-full pl-[8vw] pr-[12vw]">
        <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.22em] uppercase mb-[3vh]">
          SceptreSpan
        </div>

        <h1 className="font-display font-extrabold text-[#F0EDE6] leading-[1.05] tracking-tight mb-[3vh]" style={{ fontSize: '5.5vw', textWrap: 'balance' }}>
          Infrastructure for Safe AI at the Edge.
        </h1>

        <div className="w-[8vw] h-[0.3vh] bg-[#00C4B4] mb-[6vh]" />

        <div className="flex gap-[4vw]">
          <div style={{ flex: 1 }}>
            <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.18em] uppercase mb-[2vh]">Enterprise Edge</div>
            <p className="font-display text-[#6B7585] leading-relaxed" style={{ fontSize: '2vw' }}>Governed command execution for industrial edge nodes and distributed control systems</p>
          </div>
          <div style={{ flex: 1 }}>
            <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.18em] uppercase mb-[2vh]">Robotics</div>
            <p className="font-display text-[#6B7585] leading-relaxed" style={{ fontSize: '2vw' }}>Simulator-first control planes that prevent unsafe commands from reaching physical actuators</p>
          </div>
          <div style={{ flex: 1 }}>
            <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.18em] uppercase mb-[2vh]">Security Operations</div>
            <p className="font-display text-[#6B7585] leading-relaxed" style={{ fontSize: '2vw' }}>Auditable, immutable records of every AI decision made inside the security operations perimeter</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[4.5vh] left-[8vw] right-[8vw] flex items-center justify-between">
        <span className="font-body text-[1.5vw] text-[#6B7585]/50 tracking-[0.08em]">sceptrespan.replit.app</span>
        <div className="font-body text-[1.5vw] text-[#6B7585]/35 tracking-[0.12em] uppercase">Simulator-first · Audit-secured · Hardware-gated</div>
      </div>
    </div>
  );
}
