export default function Slide6Hardware() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-[#0B0F1A]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0F1A] via-[#0D1322] to-[#0B0F1A]" />

      <div className="relative z-10 flex flex-col h-full px-[7vw] pt-[6vh] pb-[5vh]">
        <div className="font-body text-[1.5vw] text-[#00C4B4] tracking-[0.22em] uppercase mb-[2vh]">
          Hardware Workflow
        </div>
        <h2 className="font-display font-bold text-[#F0EDE6] leading-tight tracking-tight mb-[4vh]" style={{ fontSize: '3.2vw' }}>
          Simulator-first execution with a gated adapter.
        </h2>

        <div className="flex gap-[4vw] flex-1">
          <div className="flex flex-col gap-[2vh]" style={{ width: '46%' }}>
            <div className="flex gap-[2vw] items-start">
              <div className="font-body text-[2.2vw] text-[#00C4B4] font-medium leading-none" style={{ minWidth: '3vw', paddingTop: '0.3vh' }}>01</div>
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.8vh]" style={{ fontSize: '2.2vw' }}>Select Device Class</div>
                <p className="font-display text-[#6B7585] leading-snug" style={{ fontSize: '2vw' }}>Choose from Arduino, ESP32, Raspberry Pi, Servo, Sensor, or Camera</p>
              </div>
            </div>
            <div className="ml-[3vw] w-[0.15vw] h-[2.5vh] bg-[#1F2D3D]" />

            <div className="flex gap-[2vw] items-start">
              <div className="font-body text-[2.2vw] text-[#00C4B4] font-medium leading-none" style={{ minWidth: '3vw', paddingTop: '0.3vh' }}>02</div>
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.8vh]" style={{ fontSize: '2.2vw' }}>Connect Virtual Adapter</div>
                <p className="font-display text-[#6B7585] leading-snug" style={{ fontSize: '2vw' }}>Handshake validates identity, authority, and boundary compliance</p>
              </div>
            </div>
            <div className="ml-[3vw] w-[0.15vw] h-[2.5vh] bg-[#1F2D3D]" />

            <div className="flex gap-[2vw] items-start">
              <div className="font-body text-[2.2vw] text-[#00C4B4] font-medium leading-none" style={{ minWidth: '3vw', paddingTop: '0.3vh' }}>03</div>
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.8vh]" style={{ fontSize: '2.2vw' }}>Simulation Required</div>
                <p className="font-display text-[#6B7585] leading-snug" style={{ fontSize: '2vw' }}>All commands execute against the virtual twin before hardware is considered</p>
              </div>
            </div>
            <div className="ml-[3vw] w-[0.15vw] h-[2.5vh] bg-[#1F2D3D]" />

            <div className="flex gap-[2vw] items-start">
              <div className="font-body text-[2.2vw] text-[#00C4B4] font-medium leading-none" style={{ minWidth: '3vw', paddingTop: '0.3vh' }}>04</div>
              <div>
                <div className="font-display font-semibold text-[#F0EDE6] mb-[0.8vh]" style={{ fontSize: '2.2vw' }}>Live Session Metrics</div>
                <p className="font-display text-[#6B7585] leading-snug" style={{ fontSize: '2vw' }}>Heartbeat, latency, packet counts, and safety state tracked per session</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[2vh]" style={{ width: '46%' }}>
            <div className="bg-[#111827] border border-[#1F2D3D] rounded-xl p-[2vw] flex-1">
              <div className="font-body text-[1.5vw] text-[#6B7585] tracking-[0.12em] uppercase mb-[3vh]">Session Telemetry</div>
              <div className="grid grid-cols-2 gap-[2vh]">
                <div>
                  <div className="font-body text-[1.5vw] text-[#6B7585] tracking-[0.1em] uppercase mb-[0.8vh]">Heartbeat</div>
                  <div className="font-body text-[2.8vw] text-[#4CAF7C] font-medium">Active</div>
                </div>
                <div>
                  <div className="font-body text-[1.5vw] text-[#6B7585] tracking-[0.1em] uppercase mb-[0.8vh]">Latency</div>
                  <div className="font-body text-[2.8vw] text-[#F0EDE6] font-medium">12 ms</div>
                </div>
                <div>
                  <div className="font-body text-[1.5vw] text-[#6B7585] tracking-[0.1em] uppercase mb-[0.8vh]">Packets Sent</div>
                  <div className="font-body text-[2.8vw] text-[#F0EDE6] font-medium">847</div>
                </div>
                <div>
                  <div className="font-body text-[1.5vw] text-[#6B7585] tracking-[0.1em] uppercase mb-[0.8vh]">Safety State</div>
                  <div className="font-body text-[2.8vw] text-[#4CAF7C] font-medium">Nominal</div>
                </div>
              </div>
              <div className="mt-[3vh] pt-[2.5vh] border-t border-[#1F2D3D]">
                <div className="font-body text-[1.5vw] text-[#6B7585] tracking-[0.1em] uppercase mb-[1.5vh]">Adapter Mode</div>
                <div className="font-display text-[2vw] text-[#00C4B4]">Virtual — Hardware execution gated</div>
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
