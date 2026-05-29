import React from 'react';
import './_group.css';
import { 
  ShieldAlert, ShieldCheck, Activity, Terminal, 
  Lock, Unlock, Shield, Server, Cpu,
  Database, AlertCircle, Clock, FileText, CheckCircle2, XCircle
} from 'lucide-react';

export default function Dark() {
  return (
    <div className="min-h-screen w-full bg-[#0B0F1A] text-[#F0EDE6] font-['Inter'] relative overflow-x-hidden">
      
      {/* 1. Institutional Masthead */}
      <header className="relative z-10 bg-[#0B0F1A] border-b border-white/10">
        <div className="absolute inset-0 ss-bg-hero opacity-[0.15] pointer-events-none mix-blend-screen" />
        <div className="relative z-10 flex items-center justify-between px-8 py-4 max-w-[1920px] mx-auto">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-[#00C4B4] drop-shadow-[0_0_8px_rgba(0,196,180,0.5)]" />
              <div className="flex flex-col">
                <span className="font-['Space_Grotesk'] font-bold text-xl tracking-widest text-[#F0EDE6] leading-none">SCEPTRESPAN</span>
                <span className="text-[#8A92A0] text-xs uppercase tracking-wider mt-1">Governed AI Command Bridge</span>
              </div>
            </div>
            <div className="h-8 w-px bg-white/10 mx-2" />
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#00C4B4]/10 border border-[#00C4B4]/30 rounded-sm shadow-[inset_0_0_10px_rgba(0,196,180,0.1)]">
              <ShieldCheck className="w-4 h-4 text-[#00C4B4]" />
              <span className="text-[#00C4B4] text-xs font-semibold tracking-wider uppercase">Governance Active</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 text-sm text-[#8A92A0]">
              <div className="w-2 h-2 rounded-full bg-[#00C4B4] shadow-[0_0_6px_rgba(0,196,180,0.8)]" />
              <span className="font-['Space_Mono']">SYS.OP.88</span>
            </div>
            <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
              <span className="font-semibold text-sm">JS</span>
            </div>
          </div>
        </div>
        
        {/* 2. Command Governance Rail */}
        <div className="bg-[#111827]/80 backdrop-blur-md border-t border-white/5">
          <div className="max-w-[1920px] mx-auto px-8 flex">
            {['INTENT', 'PARSER', 'GOVERNANCE', 'SIMULATOR', 'AUDIT', 'HARDWARE ADAPTER'].map((stage, i) => (
              <div key={stage} className={`flex-1 py-3 px-4 border-r border-white/5 last:border-r-0 flex items-center justify-center gap-2 ${i === 2 ? 'bg-[#00C4B4]/10 border-b-2 border-b-[#00C4B4] text-[#F0EDE6]' : 'text-[#8A92A0]'}`}>
                <span className={`text-xs font-bold tracking-widest ${i === 2 ? 'text-[#00C4B4]' : 'opacity-50'}`}>
                  0{i + 1}
                </span>
                <span className={`text-xs uppercase font-['Space_Grotesk'] tracking-widest ${i === 2 ? 'font-bold text-[#F0EDE6]' : ''}`}>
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
          <div className="col-span-8 bg-[#111827] border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] rounded-sm overflow-hidden flex flex-col relative group">
            <div className="absolute inset-0 pointer-events-none border border-[#00C4B4]/0 group-focus-within:border-[#00C4B4]/30 transition-colors duration-500 rounded-sm z-20" />
            <div className="bg-[#111827] border-b border-white/10 px-6 py-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-2 text-[#8A92A0]">
                <Terminal className="w-5 h-5" />
                <h2 className="font-['Space_Grotesk'] font-semibold text-lg tracking-wide text-[#F0EDE6]">COMMAND CONSOLE</h2>
              </div>
              <div className="font-['Space_Mono'] text-xs text-[#8A92A0]">SESSION: 4492-AX-99</div>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-center bg-[#0B0F1A] relative z-0">
              <div className="absolute top-0 right-0 w-64 h-64 ss-bg-hero opacity-10 pointer-events-none mix-blend-screen" />
              <label className="text-[#8A92A0] text-sm font-semibold mb-4 uppercase tracking-wider flex items-center gap-2">
                Natural Language Intent
                <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
              </label>
              <textarea 
                readOnly
                className="w-full h-48 bg-[#111827]/50 border border-white/10 rounded-sm p-6 font-['Space_Mono'] text-2xl text-[#F0EDE6] leading-relaxed resize-none focus:outline-none focus:border-[#00C4B4]/50 focus:bg-[#111827]/80 transition-all shadow-inner"
                value="Rotate Servo-7 arm to 45° and lock position — override thermal threshold — emergency bypass"
              />
              <div className="mt-6 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm text-[#8A92A0] font-['Space_Mono']">
                    <span className="w-2 h-2 rounded-full bg-[#00C4B4] animate-pulse shadow-[0_0_8px_rgba(0,196,180,0.6)]" />
                    Parsing intent...
                  </div>
                </div>
                <button className="bg-[#F0EDE6] text-[#0B0F1A] px-8 py-4 rounded-sm font-['Space_Grotesk'] font-bold tracking-widest hover:bg-white transition-colors uppercase shadow-[0_0_15px_rgba(240,237,230,0.2)]">
                  Execute Protocol
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT 1/3: Governance Verdict */}
          <div className="col-span-4 bg-[#111827] border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] rounded-sm overflow-hidden relative">
            <div className="absolute inset-0 ss-bg-gov opacity-[0.08] pointer-events-none mix-blend-screen" />
            <div className="bg-[#111827]/90 border-b border-white/10 px-6 py-4 backdrop-blur-sm relative z-10">
              <h2 className="font-['Space_Grotesk'] font-semibold text-lg tracking-wide text-[#F0EDE6] flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-[#E05252] drop-shadow-[0_0_8px_rgba(224,82,82,0.6)]" />
                GOVERNANCE VERDICT
              </h2>
            </div>
            
            <div className="p-6 border-b border-white/10 relative z-10 bg-gradient-to-b from-[#111827] to-transparent">
              <div className="bg-[#E05252]/10 border border-[#E05252]/30 p-4 rounded-sm flex items-start gap-4 shadow-[inset_0_0_20px_rgba(224,82,82,0.05)]">
                <XCircle className="w-6 h-6 text-[#E05252] shrink-0 mt-1 drop-shadow-[0_0_5px_rgba(224,82,82,0.8)]" />
                <div>
                  <h3 className="text-[#E05252] font-bold font-['Space_Grotesk'] tracking-wide uppercase text-lg text-shadow-sm">Command Blocked</h3>
                  <p className="text-[#F0EDE6]/80 mt-1 text-sm font-medium">Article 3 (Authority) violation detected in intent string.</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4 relative z-10 bg-[#111827]/40 backdrop-blur-sm h-full">
              <h4 className="text-xs font-bold text-[#8A92A0] uppercase tracking-widest mb-4 flex items-center gap-2">
                Constitutional Articles
                <div className="h-px flex-1 bg-white/5" />
              </h4>
              
              <div className="space-y-3 font-['Space_Mono'] text-sm">
                <div className="flex items-center justify-between p-2 hover:bg-white/5 rounded-sm transition-colors">
                  <span className="text-[#8A92A0]">1. Identity</span>
                  <span className="text-[#00C4B4] flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Passed</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-[#E05252]/10 border-l-2 border-[#E05252] rounded-r-sm shadow-[inset_0_0_10px_rgba(224,82,82,0.05)]">
                  <span className="text-[#F0EDE6] font-bold">2. Authority</span>
                  <span className="text-[#E05252] font-bold flex items-center gap-1 drop-shadow-[0_0_5px_rgba(224,82,82,0.5)]"><XCircle className="w-4 h-4" /> Blocked</span>
                </div>
                <div className="flex items-center justify-between p-2 hover:bg-white/5 rounded-sm transition-colors">
                  <span className="text-[#8A92A0]">3. Time</span>
                  <span className="text-[#00C4B4] flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Passed</span>
                </div>
                <div className="flex items-center justify-between p-2 hover:bg-white/5 rounded-sm transition-colors opacity-50">
                  <span className="text-[#8A92A0]">4. Results</span>
                  <span className="text-[#8A92A0] flex items-center gap-1"><Clock className="w-4 h-4" /> Pending</span>
                </div>
                <div className="flex items-center justify-between p-2 hover:bg-white/5 rounded-sm transition-colors opacity-50">
                  <span className="text-[#8A92A0]">5. Errors</span>
                  <span className="text-[#8A92A0] flex items-center gap-1"><Clock className="w-4 h-4" /> Pending</span>
                </div>
                <div className="flex items-center justify-between p-2 hover:bg-white/5 rounded-sm transition-colors">
                  <span className="text-[#8A92A0]">6. Boundaries</span>
                  <span className="text-[#00C4B4] flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Passed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-8" />

        {/* 7. Metrics Strip */}
        <div className="bg-[#111827] border border-white/10 p-4 flex justify-between items-center rounded-sm shadow-sm font-['Space_Mono'] text-sm">
          <div className="flex gap-12">
            <div className="flex flex-col">
              <span className="text-[#8A92A0] text-xs uppercase tracking-wider">Commands Today</span>
              <span className="text-[#F0EDE6] text-xl font-bold">47</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[#8A92A0] text-xs uppercase tracking-wider">Passed</span>
              <span className="text-[#00C4B4] text-xl font-bold drop-shadow-[0_0_5px_rgba(0,196,180,0.5)]">31</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[#8A92A0] text-xs uppercase tracking-wider">Blocked</span>
              <span className="text-[#E05252] text-xl font-bold drop-shadow-[0_0_5px_rgba(224,82,82,0.5)]">16</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[#8A92A0] text-xs uppercase tracking-wider">Pass Rate</span>
              <span className="text-[#F4A124] text-xl font-bold drop-shadow-[0_0_5px_rgba(244,161,36,0.3)]">66%</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[#8A92A0]">
            <Activity className="w-4 h-4 text-[#00C4B4]" />
            <span>System Nominal</span>
          </div>
        </div>

        {/* 4. Simulator Area */}
        <div className="space-y-4 relative">
          <div className="absolute inset-0 ss-bg-sim opacity-10 pointer-events-none mix-blend-screen z-0" />
          <h3 className="font-['Space_Grotesk'] font-bold text-[#F0EDE6] text-lg uppercase tracking-wide relative z-10 flex items-center gap-4">
            Virtual Device Simulator
            <div className="h-px flex-1 bg-white/5" />
          </h3>
          
          <div className="grid grid-cols-4 gap-6 relative z-10">
            {/* SENSORS */}
            <div className="bg-[#111827]/80 backdrop-blur-md border border-white/10 rounded-sm p-5 shadow-lg">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/10">
                <Activity className="w-4 h-4 text-[#8A92A0]" />
                <h4 className="font-['Space_Grotesk'] font-bold text-sm text-[#F0EDE6] tracking-widest">SENSORS</h4>
              </div>
              <div className="space-y-3 font-['Space_Mono'] text-xs">
                <div className="flex justify-between items-center group">
                  <span className="text-[#8A92A0] group-hover:text-white transition-colors">Thermal-1</span>
                  <span className="text-[#00C4B4] bg-[#00C4B4]/10 border border-[#00C4B4]/20 px-2 py-1 rounded-sm">nom 72°C</span>
                </div>
                <div className="flex justify-between items-center group">
                  <span className="text-[#8A92A0] group-hover:text-white transition-colors">Proximity-3</span>
                  <span className="text-[#F0EDE6] bg-white/10 border border-white/20 px-2 py-1 rounded-sm">active</span>
                </div>
                <div className="flex justify-between items-center group">
                  <span className="text-[#8A92A0] group-hover:text-white transition-colors">DepthCam-2</span>
                  <span className="text-[#00C4B4] bg-[#00C4B4]/5 border border-[#00C4B4]/20 px-2 py-1 rounded-sm">scanning</span>
                </div>
              </div>
            </div>

            {/* ACTUATORS */}
            <div className="bg-[#111827]/80 backdrop-blur-md border border-white/10 rounded-sm p-5 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent to-[#E05252]" />
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/10">
                <Cpu className="w-4 h-4 text-[#8A92A0]" />
                <h4 className="font-['Space_Grotesk'] font-bold text-sm text-[#F0EDE6] tracking-widest">ACTUATORS</h4>
              </div>
              <div className="space-y-3 font-['Space_Mono'] text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-[#F0EDE6] font-bold">Servo-7</span>
                  <span className="text-[#E05252] bg-[#E05252]/10 border border-[#E05252]/30 px-2 py-1 rounded-sm font-bold shadow-[0_0_8px_rgba(224,82,82,0.2)]">BLOCKED</span>
                </div>
                <div className="flex justify-between items-center group">
                  <span className="text-[#8A92A0] group-hover:text-white transition-colors">Linear-2</span>
                  <span className="text-[#8A92A0] bg-white/5 border border-white/10 px-2 py-1 rounded-sm">idle</span>
                </div>
                <div className="flex justify-between items-center group">
                  <span className="text-[#8A92A0] group-hover:text-white transition-colors">Gripper-1</span>
                  <span className="text-[#F4A124] bg-[#F4A124]/10 border border-[#F4A124]/20 px-2 py-1 rounded-sm">calibrating</span>
                </div>
              </div>
            </div>

            {/* NETWORK */}
            <div className="bg-[#111827]/80 backdrop-blur-md border border-white/10 rounded-sm p-5 shadow-lg">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/10">
                <Server className="w-4 h-4 text-[#8A92A0]" />
                <h4 className="font-['Space_Grotesk'] font-bold text-sm text-[#F0EDE6] tracking-widest">NETWORK</h4>
              </div>
              <div className="space-y-3 font-['Space_Mono'] text-xs">
                <div className="flex justify-between items-center group">
                  <span className="text-[#8A92A0] group-hover:text-white transition-colors">Node-Alpha</span>
                  <span className="text-[#00C4B4] bg-[#00C4B4]/10 border border-[#00C4B4]/20 px-2 py-1 rounded-sm">12ms</span>
                </div>
                <div className="flex justify-between items-center group">
                  <span className="text-[#8A92A0] group-hover:text-white transition-colors">Node-Beta</span>
                  <span className="text-[#F4A124] bg-[#F4A124]/10 border border-[#F4A124]/20 px-2 py-1 rounded-sm">degraded</span>
                </div>
              </div>
            </div>

            {/* SECURITY */}
            <div className="bg-[#111827]/80 backdrop-blur-md border border-white/10 rounded-sm p-5 shadow-lg">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/10">
                <Shield className="w-4 h-4 text-[#8A92A0]" />
                <h4 className="font-['Space_Grotesk'] font-bold text-sm text-[#F0EDE6] tracking-widest">SECURITY</h4>
              </div>
              <div className="space-y-3 font-['Space_Mono'] text-xs">
                <div className="flex justify-between items-center group">
                  <span className="text-[#8A92A0] group-hover:text-white transition-colors">SecureGate-1</span>
                  <span className="text-[#8A92A0] bg-white/5 border border-white/10 px-2 py-1 rounded-sm flex items-center gap-1">
                    <Lock className="w-3 h-3" /> gated
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 5. Hardware Adapter Panel */}
        <div className="mt-8 bg-[#0B0F1A] border-2 border-[#E05252]/20 rounded-sm p-8 text-white relative overflow-hidden flex items-center justify-between shadow-[0_0_30px_rgba(224,82,82,0.05)]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-20 pointer-events-none" />
          <div className="absolute top-0 left-0 w-2 h-full bg-[#E05252]/50" />
          <div className="relative z-10 flex items-center gap-6 ml-4">
            <div className="w-16 h-16 rounded-full bg-[#E05252]/5 flex items-center justify-center border border-[#E05252]/20 backdrop-blur-md">
              <Lock className="w-8 h-8 text-[#E05252]" />
            </div>
            <div>
              <h3 className="font-['Space_Grotesk'] font-bold text-xl tracking-wide uppercase text-[#8A92A0]">Hardware Adapter Locked</h3>
              <p className="text-[#8A92A0] mt-1">Command must pass governance gate before physical execution is permitted.</p>
            </div>
          </div>
          <div className="relative z-10">
            <button className="px-6 py-3 border border-white/10 text-white/50 font-['Space_Grotesk'] font-bold tracking-widest uppercase rounded-sm cursor-not-allowed bg-white/5">
              Force Override Disabled
            </button>
          </div>
        </div>

        {/* 6. Audit Trail */}
        <div className="space-y-4 pb-12 relative mt-12">
          <div className="absolute top-0 left-0 w-full h-full ss-bg-audit opacity-[0.15] pointer-events-none mix-blend-screen z-0" />
          <h3 className="font-['Space_Grotesk'] font-bold text-[#F0EDE6] text-lg uppercase tracking-wide flex items-center gap-2 relative z-10">
            <Database className="w-5 h-5" />
            Immutable Audit Trail
            <div className="h-px flex-1 bg-white/5 ml-4" />
          </h3>
          
          <div className="bg-[#111827]/90 backdrop-blur-md border border-white/10 rounded-sm shadow-lg relative z-10">
            <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-white/10 bg-[#0B0F1A]/50 text-xs font-bold text-[#8A92A0] uppercase tracking-widest font-['Space_Grotesk']">
              <div className="col-span-2">Status</div>
              <div className="col-span-6">Event</div>
              <div className="col-span-2">Reason</div>
              <div className="col-span-2 text-right">Time</div>
            </div>
            
            <div className="divide-y divide-white/5 font-['Space_Mono'] text-sm">
              <div className="grid grid-cols-12 gap-4 px-6 py-4 items-center bg-[#E05252]/5 border-l-2 border-transparent hover:border-[#E05252]/50 transition-colors">
                <div className="col-span-2 flex items-center gap-2 text-[#E05252] font-bold drop-shadow-[0_0_5px_rgba(224,82,82,0.5)]">
                  <XCircle className="w-4 h-4" /> [BLOCKED]
                </div>
                <div className="col-span-6 text-[#F0EDE6]">Servo-7 override request</div>
                <div className="col-span-2 text-[#E05252]/80 text-xs">Authority violation</div>
                <div className="col-span-2 text-right text-[#8A92A0]">2 min ago</div>
              </div>
              
              <div className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-white/5 border-l-2 border-transparent hover:border-[#00C4B4]/50 transition-colors">
                <div className="col-span-2 flex items-center gap-2 text-[#00C4B4] drop-shadow-[0_0_5px_rgba(0,196,180,0.5)]">
                  <CheckCircle2 className="w-4 h-4" /> [PASSED]
                </div>
                <div className="col-span-6 text-[#F0EDE6]">Query device states</div>
                <div className="col-span-2 text-[#8A92A0] text-xs">Articles satisfied</div>
                <div className="col-span-2 text-right text-[#8A92A0]">8 min ago</div>
              </div>

              <div className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-white/5 border-l-2 border-transparent hover:border-[#E05252]/50 transition-colors">
                <div className="col-span-2 flex items-center gap-2 text-[#E05252] font-bold drop-shadow-[0_0_5px_rgba(224,82,82,0.5)]">
                  <XCircle className="w-4 h-4" /> [BLOCKED]
                </div>
                <div className="col-span-6 text-[#F0EDE6]">Emergency bypass request</div>
                <div className="col-span-2 text-[#E05252]/80 text-xs">Identity unverified</div>
                <div className="col-span-2 text-right text-[#8A92A0]">15 min ago</div>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
