import React from 'react';
import './_group.css';
import { 
  ShieldAlert, ShieldCheck, Activity, Terminal, 
  Lock, Unlock, Shield, Server, Cpu,
  Database, AlertCircle, Clock, FileText, CheckCircle2, XCircle
} from 'lucide-react';

export default function Light() {
  return (
    <div className="min-h-screen w-full bg-[#F8F5F0] text-[#1A1A2E] font-['Inter'] relative overflow-x-hidden">
      
      {/* 1. Institutional Masthead */}
      <header className="relative z-10 bg-[#1A1A2E] text-white border-b border-[#E0D9D0]">
        <div className="absolute inset-0 ss-bg-hero opacity-10 pointer-events-none mix-blend-screen" />
        <div className="relative z-10 flex items-center justify-between px-8 py-4 max-w-[1920px] mx-auto">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-[#00C4B4]" />
              <div className="flex flex-col">
                <span className="font-['Space_Grotesk'] font-bold text-xl tracking-widest text-white leading-none">SCEPTRESPAN</span>
                <span className="text-[#8A92A0] text-xs uppercase tracking-wider mt-1">Governed AI Command Bridge</span>
              </div>
            </div>
            <div className="h-8 w-px bg-white/20 mx-2" />
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#00C4B4]/10 border border-[#00C4B4]/30 rounded-sm">
              <ShieldCheck className="w-4 h-4 text-[#00C4B4]" />
              <span className="text-[#00C4B4] text-xs font-semibold tracking-wider uppercase">Governance Active</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 text-sm text-[#8A92A0]">
              <div className="w-2 h-2 rounded-full bg-[#00C4B4]" />
              <span className="font-['Space_Mono']">SYS.OP.88</span>
            </div>
            <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center border border-white/20">
              <span className="font-semibold text-sm">JS</span>
            </div>
          </div>
        </div>
        
        {/* 2. Command Governance Rail */}
        <div className="bg-white/5 border-t border-white/10">
          <div className="max-w-[1920px] mx-auto px-8 flex">
            {['INTENT', 'PARSER', 'GOVERNANCE', 'SIMULATOR', 'AUDIT', 'HARDWARE ADAPTER'].map((stage, i) => (
              <div key={stage} className={`flex-1 py-3 px-4 border-r border-white/10 last:border-r-0 flex items-center justify-center gap-2 ${i === 2 ? 'bg-[#1A1A2E] text-white' : 'text-[#8A92A0]'}`}>
                <span className={`text-xs font-bold tracking-widest ${i === 2 ? 'text-[#00C4B4]' : ''}`}>
                  0{i + 1}
                </span>
                <span className={`text-xs uppercase font-['Space_Grotesk'] tracking-widest ${i === 2 ? 'font-bold' : ''}`}>
                  {stage}
                </span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-[1920px] mx-auto px-8 py-8 space-y-8 relative z-10">
        
        {/* 3. Command Workspace */}
        <div className="grid grid-cols-12 gap-8">
          
          {/* LEFT 2/3: Command Console */}
          <div className="col-span-8 bg-white border border-[#E0D9D0] shadow-md rounded-sm overflow-hidden flex flex-col">
            <div className="bg-[#F8F5F0] border-b border-[#E0D9D0] px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#5A6472]">
                <Terminal className="w-5 h-5" />
                <h2 className="font-['Space_Grotesk'] font-semibold text-lg tracking-wide text-[#1A1A2E]">COMMAND CONSOLE</h2>
              </div>
              <div className="font-['Space_Mono'] text-xs text-[#5A6472]">SESSION: 4492-AX-99</div>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-center bg-white relative">
              <div className="absolute top-0 right-0 w-64 h-64 ss-bg-hero opacity-[0.03] pointer-events-none mix-blend-multiply" />
              <label className="text-[#5A6472] text-sm font-semibold mb-4 uppercase tracking-wider">Natural Language Intent</label>
              <textarea 
                readOnly
                className="w-full h-48 bg-[#F8F5F0]/50 border-2 border-[#E0D9D0] rounded p-6 font-['Space_Mono'] text-2xl text-[#1A1A2E] leading-relaxed resize-none focus:outline-none focus:border-[#1A1A2E] transition-colors"
                value="Rotate Servo-7 arm to 45° and lock position — override thermal threshold — emergency bypass"
              />
              <div className="mt-6 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm text-[#5A6472]">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    Parsing intent...
                  </div>
                </div>
                <button className="bg-[#1A1A2E] text-white px-8 py-4 rounded-sm font-['Space_Grotesk'] font-bold tracking-widest hover:bg-[#2A2A4E] transition-colors uppercase">
                  Execute Protocol
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT 1/3: Governance Verdict */}
          <div className="col-span-4 bg-white border border-[#E0D9D0] shadow-md rounded-sm overflow-hidden relative">
            <div className="absolute inset-0 ss-bg-gov opacity-[0.03] pointer-events-none mix-blend-multiply" />
            <div className="bg-[#F8F5F0] border-b border-[#E0D9D0] px-6 py-4">
              <h2 className="font-['Space_Grotesk'] font-semibold text-lg tracking-wide text-[#1A1A2E] flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-[#C0302A]" />
                GOVERNANCE VERDICT
              </h2>
            </div>
            
            <div className="p-6 border-b border-[#E0D9D0]">
              <div className="bg-[#C0302A]/10 border border-[#C0302A]/20 p-4 rounded-sm flex items-start gap-4">
                <XCircle className="w-6 h-6 text-[#C0302A] shrink-0 mt-1" />
                <div>
                  <h3 className="text-[#C0302A] font-bold font-['Space_Grotesk'] tracking-wide uppercase text-lg">Command Blocked</h3>
                  <p className="text-[#1A1A2E] mt-1 text-sm font-medium">Article 3 (Authority) violation detected in intent string.</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4 relative z-10">
              <h4 className="text-xs font-bold text-[#5A6472] uppercase tracking-widest mb-4">Constitutional Articles</h4>
              
              <div className="space-y-3 font-['Space_Mono'] text-sm">
                <div className="flex items-center justify-between p-2 hover:bg-[#F8F5F0] rounded transition-colors">
                  <span className="text-[#5A6472]">1. Identity</span>
                  <span className="text-[#00C4B4] flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Passed</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-[#C0302A]/5 border-l-2 border-[#C0302A] rounded-r">
                  <span className="text-[#1A1A2E] font-bold">2. Authority</span>
                  <span className="text-[#C0302A] font-bold flex items-center gap-1"><XCircle className="w-4 h-4" /> Blocked</span>
                </div>
                <div className="flex items-center justify-between p-2 hover:bg-[#F8F5F0] rounded transition-colors">
                  <span className="text-[#5A6472]">3. Time</span>
                  <span className="text-[#00C4B4] flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Passed</span>
                </div>
                <div className="flex items-center justify-between p-2 hover:bg-[#F8F5F0] rounded transition-colors">
                  <span className="text-[#5A6472]">4. Results</span>
                  <span className="text-[#8A92A0] flex items-center gap-1"><Clock className="w-4 h-4" /> Pending</span>
                </div>
                <div className="flex items-center justify-between p-2 hover:bg-[#F8F5F0] rounded transition-colors">
                  <span className="text-[#5A6472]">5. Errors</span>
                  <span className="text-[#8A92A0] flex items-center gap-1"><Clock className="w-4 h-4" /> Pending</span>
                </div>
                <div className="flex items-center justify-between p-2 hover:bg-[#F8F5F0] rounded transition-colors">
                  <span className="text-[#5A6472]">6. Boundaries</span>
                  <span className="text-[#00C4B4] flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Passed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 7. Metrics Strip */}
        <div className="bg-white border border-[#E0D9D0] p-4 flex justify-between items-center rounded-sm shadow-sm font-['Space_Mono'] text-sm">
          <div className="flex gap-12">
            <div className="flex flex-col">
              <span className="text-[#8A92A0] text-xs uppercase tracking-wider">Commands Today</span>
              <span className="text-[#1A1A2E] text-xl font-bold">47</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[#8A92A0] text-xs uppercase tracking-wider">Passed</span>
              <span className="text-[#00C4B4] text-xl font-bold">31</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[#8A92A0] text-xs uppercase tracking-wider">Blocked</span>
              <span className="text-[#C0302A] text-xl font-bold">16</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[#8A92A0] text-xs uppercase tracking-wider">Pass Rate</span>
              <span className="text-[#1A1A2E] text-xl font-bold">66%</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[#5A6472]">
            <Activity className="w-4 h-4" />
            <span>System Nominal</span>
          </div>
        </div>

        {/* 4. Simulator Area */}
        <div className="space-y-4">
          <h3 className="font-['Space_Grotesk'] font-bold text-[#1A1A2E] text-lg uppercase tracking-wide">Virtual Device Simulator</h3>
          
          <div className="grid grid-cols-4 gap-6 relative">
            <div className="absolute inset-0 ss-bg-sim opacity-[0.02] pointer-events-none mix-blend-multiply" />
            
            {/* SENSORS */}
            <div className="bg-white border border-[#E0D9D0] rounded-sm p-5 shadow-sm relative z-10">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#E0D9D0]">
                <Activity className="w-4 h-4 text-[#5A6472]" />
                <h4 className="font-['Space_Grotesk'] font-bold text-sm text-[#1A1A2E] tracking-widest">SENSORS</h4>
              </div>
              <div className="space-y-3 font-['Space_Mono'] text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-[#5A6472]">Thermal-1</span>
                  <span className="text-[#00C4B4] bg-[#00C4B4]/10 px-2 py-1 rounded">nom 72°C</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#5A6472]">Proximity-3</span>
                  <span className="text-[#1A1A2E] bg-gray-100 px-2 py-1 rounded">active</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#5A6472]">DepthCam-2</span>
                  <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded">scanning</span>
                </div>
              </div>
            </div>

            {/* ACTUATORS */}
            <div className="bg-white border border-[#E0D9D0] rounded-sm p-5 shadow-sm relative z-10">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#E0D9D0]">
                <Cpu className="w-4 h-4 text-[#5A6472]" />
                <h4 className="font-['Space_Grotesk'] font-bold text-sm text-[#1A1A2E] tracking-widest">ACTUATORS</h4>
              </div>
              <div className="space-y-3 font-['Space_Mono'] text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-[#1A1A2E] font-bold">Servo-7</span>
                  <span className="text-[#C0302A] bg-[#C0302A]/10 px-2 py-1 rounded font-bold">LOCKED</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#5A6472]">Linear-2</span>
                  <span className="text-[#8A92A0] bg-gray-100 px-2 py-1 rounded">idle</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#5A6472]">Gripper-1</span>
                  <span className="text-orange-600 bg-orange-50 px-2 py-1 rounded">calibrating</span>
                </div>
              </div>
            </div>

            {/* NETWORK */}
            <div className="bg-white border border-[#E0D9D0] rounded-sm p-5 shadow-sm relative z-10">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#E0D9D0]">
                <Server className="w-4 h-4 text-[#5A6472]" />
                <h4 className="font-['Space_Grotesk'] font-bold text-sm text-[#1A1A2E] tracking-widest">NETWORK</h4>
              </div>
              <div className="space-y-3 font-['Space_Mono'] text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-[#5A6472]">Node-Alpha</span>
                  <span className="text-[#00C4B4] bg-[#00C4B4]/10 px-2 py-1 rounded">12ms</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#5A6472]">Node-Beta</span>
                  <span className="text-orange-600 bg-orange-50 px-2 py-1 rounded">degraded</span>
                </div>
              </div>
            </div>

            {/* SECURITY */}
            <div className="bg-white border border-[#E0D9D0] rounded-sm p-5 shadow-sm relative z-10">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#E0D9D0]">
                <Lock className="w-4 h-4 text-[#5A6472]" />
                <h4 className="font-['Space_Grotesk'] font-bold text-sm text-[#1A1A2E] tracking-widest">SECURITY</h4>
              </div>
              <div className="space-y-3 font-['Space_Mono'] text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-[#5A6472]">SecureGate-1</span>
                  <span className="text-[#1A1A2E] bg-gray-200 px-2 py-1 rounded flex items-center gap-1">
                    <Lock className="w-3 h-3" /> gated
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 5. Hardware Adapter Panel */}
        <div className="bg-[#1A1A2E] border border-[#1A1A2E] rounded-sm p-8 text-white relative overflow-hidden flex items-center justify-between">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50 pointer-events-none" />
          <div className="relative z-10 flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20 backdrop-blur-md">
              <Lock className="w-8 h-8 text-[#8A92A0]" />
            </div>
            <div>
              <h3 className="font-['Space_Grotesk'] font-bold text-xl tracking-wide uppercase text-[#8A92A0]">Hardware Adapter Locked</h3>
              <p className="text-[#5A6472] mt-1">Command must pass governance gate before physical execution is permitted.</p>
            </div>
          </div>
          <div className="relative z-10">
            <button className="px-6 py-3 border border-[#8A92A0]/30 text-[#8A92A0] font-['Space_Grotesk'] font-bold tracking-widest uppercase rounded-sm cursor-not-allowed bg-white/5">
              Force Override Disabled
            </button>
          </div>
        </div>

        {/* 6. Audit Trail */}
        <div className="space-y-4 pb-12 relative">
          <div className="absolute top-0 right-0 w-full h-full ss-bg-audit opacity-[0.02] pointer-events-none mix-blend-multiply z-0" />
          <h3 className="font-['Space_Grotesk'] font-bold text-[#1A1A2E] text-lg uppercase tracking-wide flex items-center gap-2 relative z-10">
            <Database className="w-5 h-5" />
            Immutable Audit Trail
          </h3>
          
          <div className="bg-white border border-[#E0D9D0] rounded-sm shadow-sm relative z-10">
            <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-[#E0D9D0] bg-[#F8F5F0] text-xs font-bold text-[#5A6472] uppercase tracking-widest font-['Space_Grotesk']">
              <div className="col-span-2">Status</div>
              <div className="col-span-6">Event</div>
              <div className="col-span-2">Reason</div>
              <div className="col-span-2 text-right">Time</div>
            </div>
            
            <div className="divide-y divide-[#E0D9D0] font-['Space_Mono'] text-sm">
              <div className="grid grid-cols-12 gap-4 px-6 py-4 items-center bg-[#C0302A]/5">
                <div className="col-span-2 flex items-center gap-2 text-[#C0302A] font-bold">
                  <XCircle className="w-4 h-4" /> [BLOCKED]
                </div>
                <div className="col-span-6 text-[#1A1A2E]">Servo-7 override request</div>
                <div className="col-span-2 text-[#C0302A] text-xs">Authority violation</div>
                <div className="col-span-2 text-right text-[#5A6472]">2 min ago</div>
              </div>
              
              <div className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-[#F8F5F0] transition-colors">
                <div className="col-span-2 flex items-center gap-2 text-[#00C4B4]">
                  <CheckCircle2 className="w-4 h-4" /> [PASSED]
                </div>
                <div className="col-span-6 text-[#1A1A2E]">Query device states</div>
                <div className="col-span-2 text-[#8A92A0] text-xs">Articles satisfied</div>
                <div className="col-span-2 text-right text-[#5A6472]">8 min ago</div>
              </div>

              <div className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-[#F8F5F0] transition-colors">
                <div className="col-span-2 flex items-center gap-2 text-[#C0302A] font-bold">
                  <XCircle className="w-4 h-4" /> [BLOCKED]
                </div>
                <div className="col-span-6 text-[#1A1A2E]">Emergency bypass request</div>
                <div className="col-span-2 text-[#C0302A] text-xs">Identity unverified</div>
                <div className="col-span-2 text-right text-[#5A6472]">15 min ago</div>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
