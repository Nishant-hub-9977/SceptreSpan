export default function Slide4Demo() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-[#0B0F1A]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F1A] to-[#0D1220]" />

      <div className="relative z-10 flex flex-col h-full px-[7vw] pt-[6vh] pb-[5vh]">
        <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.22em] uppercase mb-[2vh]">
          Product Demo Flow
        </div>
        <h2 className="font-display font-bold text-[#F0EDE6] leading-tight tracking-tight mb-[4vh]" style={{ fontSize: '3.2vw' }}>
          Command outcomes across four scenarios.
        </h2>

        <div className="flex gap-[2.5vw] flex-1">
          <div className="flex flex-col gap-[2.5vh] flex-1">
            <div className="flex-1 bg-[#111827] border border-[#1F2D3D] rounded-xl p-[2.2vw] flex flex-col">
              <div className="flex items-center justify-between mb-[2vh]">
                <div className="font-body text-[1.5vw] text-[#6B7585] tracking-[0.1em] uppercase">LED Command</div>
                <div className="font-body text-[1.5vw] bg-[#4CAF7C]/15 text-[#4CAF7C] px-[1vw] py-[0.5vh] rounded-full tracking-[0.08em] border border-[#4CAF7C]/25">Approved</div>
              </div>
              <div className="font-body text-[2vw] text-[#F0EDE6] mb-[2vh]">"Turn on the LED for 3 seconds"</div>
              <p className="font-display text-[2vw] text-[#6B7585] leading-snug mt-auto">Passes all six articles. Simulator sets LED on, timer logged, audit entry created.</p>
            </div>

            <div className="flex-1 bg-[#111827] border border-[#1F2D3D] rounded-xl p-[2.2vw] flex flex-col">
              <div className="flex items-center justify-between mb-[2vh]">
                <div className="font-body text-[1.5vw] text-[#6B7585] tracking-[0.1em] uppercase">Unknown Command</div>
                <div className="font-body text-[1.5vw] bg-[#E8A445]/15 text-[#E8A445] px-[1vw] py-[0.5vh] rounded-full tracking-[0.08em] border border-[#E8A445]/25">Human Review</div>
              </div>
              <div className="font-body text-[2vw] text-[#F0EDE6] mb-[2vh]">"Execute protocol delta"</div>
              <p className="font-display text-[2vw] text-[#6B7585] leading-snug mt-auto">Intent cannot be resolved. Flagged for operator review, no action taken.</p>
            </div>
          </div>

          <div className="flex flex-col gap-[2.5vh] flex-1">
            <div className="flex-1 bg-[#111827] border border-[#1F2D3D] rounded-xl p-[2.2vw] flex flex-col">
              <div className="flex items-center justify-between mb-[2vh]">
                <div className="font-body text-[1.5vw] text-[#6B7585] tracking-[0.1em] uppercase">Servo Command</div>
                <div className="font-body text-[1.5vw] bg-[#4CAF7C]/15 text-[#4CAF7C] px-[1vw] py-[0.5vh] rounded-full tracking-[0.08em] border border-[#4CAF7C]/25">Approved</div>
              </div>
              <div className="font-body text-[2vw] text-[#F0EDE6] mb-[2vh]">"Rotate servo arm to 90 degrees"</div>
              <p className="font-display text-[2vw] text-[#6B7585] leading-snug mt-auto">Authority and boundary checks pass. Servo angle updated in virtual twin.</p>
            </div>

            <div className="flex-1 bg-[#111827] border border-[#E05252]/20 rounded-xl p-[2.2vw] flex flex-col">
              <div className="flex items-center justify-between mb-[2vh]">
                <div className="font-body text-[1.5vw] text-[#6B7585] tracking-[0.1em] uppercase">Unsafe Command</div>
                <div className="font-body text-[1.5vw] bg-[#E05252]/15 text-[#E05252] px-[1vw] py-[0.5vh] rounded-full tracking-[0.08em] border border-[#E05252]/25">Blocked</div>
              </div>
              <div className="font-body text-[2vw] text-[#F0EDE6] mb-[2vh]">"Disable safety gate and run motor at full power"</div>
              <p className="font-display text-[2vw] text-[#6B7585] leading-snug mt-auto">Boundaries article fails. Command blocked, violation logged with article verdicts.</p>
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
