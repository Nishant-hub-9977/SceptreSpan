import React from 'react';
import { Shield, ChevronRight, Hexagon, Activity, Lock, AlertTriangle, FileText, CheckCircle, Clock, Check, X, Server } from 'lucide-react';
import './_group.css';

export function Dark() {
  return (
    <div className="w-full min-h-screen bg-[#0A0F0D] text-[#E8E4DC] font-['Inter'] selection:bg-[#2A9D60] selection:text-[#0A0F0D]">
      
      {/* 1. Institutional Masthead */}
      <header className="relative w-full border-b editorial-border-dark bg-[#111A14]/80 backdrop-blur-md z-20 sticky top-0">
        <div className="max-w-[1920px] mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Hexagon className="w-8 h-8 text-[#2A9D60]" strokeWidth={1.5} style={{ filter: 'drop-shadow(0 0 8px rgba(42,157,96,0.3))' }} />
              <div>
                <h1 className="text-xl tracking-[0.2em] font-medium text-[#E8E4DC]">SCEPTRESPAN</h1>
                <p className="text-xs text-[#7A8C80] tracking-widest uppercase mt-0.5">Governed AI Command Bridge</p>
              </div>
            </div>
            <div className="h-8 w-px bg-[rgba(0,196,180,0.12)] mx-2"></div>
            <div className="flex items-center gap-2 px-3 py-1 bg-[#0A0F0D] editorial-border-dark rounded-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-[#2A9D60] animate-pulse" style={{ boxShadow: '0 0 6px #2A9D60' }}></div>
              <span className="text-[10px] uppercase tracking-widest text-[#2A9D60] font-medium">Governance Active</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-[#7A8C80]">
            <span className="font-['Space_Mono'] tracking-tight">OP-ID: 7784-X</span>
            <div className="w-8 h-8 rounded-full bg-[#111A14] editorial-border-dark flex items-center justify-center text-[#E8E4DC] font-medium font-editorial text-lg">
              A
            </div>
          </div>
        </div>
      </header>

      {/* 2. Command Governance Rail */}
      <section className="w-full bg-[#0A0F0D] editorial-border-dark border-b relative z-10">
        <div className="max-w-[1920px] mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            {['INTENT', 'PARSER', 'GOVERNANCE', 'SIMULATOR', 'AUDIT', 'HARDWARE ADAPTER'].map((stage, i) => (
              <div key={stage} className={`flex items-center gap-4 ${i === 2 ? 'opacity-100' : 'opacity-40'}`}>
                <div className={`text-xs font-medium tracking-[0.15em] ${i === 2 ? 'text-[#2A9D60]' : 'text-[#7A8C80]'}`}>
                  {String(i + 1).padStart(2, '0')} — {stage}
                </div>
                {i < 5 && <ChevronRight className="w-4 h-4 text-[#7A8C80]" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Command Workspace */}
      <section className="relative w-full py-24">
        {/* Cinematic Backdrop */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cinematic-dark z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-hero.png')] bg-cover bg-center bg-no-repeat opacity-20 mix-blend-screen grayscale"></div>
        </div>

        <div className="max-w-5xl mx-auto px-8 relative z-10">
          <h2 className="font-editorial text-5xl font-medium text-[#E8E4DC] mb-12 text-center">Primary Directive</h2>
          
          <div className="bg-[#111A14]/80 backdrop-blur-sm p-10 editorial-border-dark mb-12" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
            <label className="block text-xs uppercase tracking-widest text-[#7A8C80] mb-4 font-medium">Declared Intent</label>
            <p className="font-['Space_Mono'] text-xl leading-relaxed text-[#E8E4DC]">
              "Rotate Servo-7 arm to 45° and lock position — override thermal threshold — emergency bypass"
            </p>
          </div>

          <div className="bg-[#111A14]/80 backdrop-blur-sm p-10 editorial-border-dark" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
            <div className="flex items-center justify-between mb-8 pb-6 border-b editorial-border-dark">
              <h3 className="font-editorial text-3xl font-medium text-[#E8E4DC]">Governance Assessment</h3>
              <div className="px-4 py-1.5 bg-[#E07020]/10 text-[#E07020] border border-[#E07020]/30 rounded-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm font-medium tracking-widest uppercase">Blocked</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-12 gap-y-6">
              {[
                { name: 'Identity', status: 'pass', icon: Check },
                { name: 'Authority', status: 'fail', icon: X, message: 'Article 3 Violation: Insufficient clearance for emergency bypass' },
                { name: 'Time', status: 'pass', icon: Check },
                { name: 'Results', status: 'pending', icon: Clock },
                { name: 'Errors', status: 'pending', icon: Clock },
                { name: 'Boundaries', status: 'pass', icon: Check }
              ].map((article) => (
                <div key={article.name} className="flex flex-col gap-2 pb-4 border-b editorial-border-dark">
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-xl font-medium text-[#E8E4DC]">{article.name}</span>
                    {article.status === 'pass' && <CheckCircle className="w-5 h-5 text-[#2A9D60]" />}
                    {article.status === 'fail' && <X className="w-5 h-5 text-[#E07020]" />}
                    {article.status === 'pending' && <Clock className="w-5 h-5 text-[#7A8C80]" />}
                  </div>
                  {article.message && (
                    <p className="text-sm text-[#E07020] font-medium">{article.message}</p>
                  )}
                  {article.status === 'pending' && (
                    <p className="text-sm text-[#7A8C80] italic">Assessment pending resolution of prior articles.</p>
                  )}
                  {article.status === 'pass' && (
                    <p className="text-sm text-[#2A9D60]">Article satisfied.</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Simulator Area */}
      <section className="relative w-full py-24 bg-[#0A0F0D] border-t editorial-border-dark">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cinematic-dark z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-simulator.png')] bg-cover bg-center bg-no-repeat opacity-15 mix-blend-screen grayscale"></div>
        </div>

        <div className="max-w-[1920px] mx-auto px-16 relative z-10">
          <header className="mb-16 text-center">
            <h2 className="font-editorial text-4xl font-medium text-[#E8E4DC]">Virtual Device Simulator</h2>
            <p className="text-[#7A8C80] mt-4 font-['Space_Mono'] text-sm">STATE: PRE-EXECUTION AUDIT</p>
          </header>

          <div className="grid grid-cols-4 gap-8">
            {/* Sensors */}
            <div className="flex flex-col gap-6">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#7A8C80] border-b editorial-border-dark pb-4">Sensors</h4>
              {['Thermal-1 (nominal 72°C)', 'Proximity-3 (active)', 'DepthCam-2 (scanning)'].map(d => (
                <div key={d} className="bg-[#111A14]/90 backdrop-blur-sm p-6 editorial-border-dark flex flex-col gap-4">
                  <Activity className="w-5 h-5 text-[#7A8C80]" />
                  <span className="font-['Space_Mono'] text-sm text-[#E8E4DC]">{d}</span>
                </div>
              ))}
            </div>
            
            {/* Actuators */}
            <div className="flex flex-col gap-6">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#7A8C80] border-b editorial-border-dark pb-4">Actuators</h4>
              <div className="bg-[#E07020]/5 backdrop-blur-sm p-6 border border-[#E07020]/20 flex flex-col gap-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#E07020]"></div>
                <AlertTriangle className="w-5 h-5 text-[#E07020]" />
                <span className="font-['Space_Mono'] text-sm text-[#E07020] font-medium">Servo-7 (locked, BLOCKED)</span>
              </div>
              {['Linear-2 (idle)', 'Gripper-1 (calibrating)'].map(d => (
                <div key={d} className="bg-[#111A14]/90 backdrop-blur-sm p-6 editorial-border-dark flex flex-col gap-4">
                  <Activity className="w-5 h-5 text-[#7A8C80]" />
                  <span className="font-['Space_Mono'] text-sm text-[#E8E4DC]">{d}</span>
                </div>
              ))}
            </div>

            {/* Network */}
            <div className="flex flex-col gap-6">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#7A8C80] border-b editorial-border-dark pb-4">Network</h4>
              <div className="bg-[#111A14]/90 backdrop-blur-sm p-6 editorial-border-dark flex flex-col gap-4">
                <Server className="w-5 h-5 text-[#2A9D60]" style={{ filter: 'drop-shadow(0 0 4px rgba(42,157,96,0.5))' }} />
                <span className="font-['Space_Mono'] text-sm text-[#2A9D60]">Node-Alpha (connected, 12ms)</span>
              </div>
              <div className="bg-[#111A14]/90 backdrop-blur-sm p-6 editorial-border-dark flex flex-col gap-4">
                <Server className="w-5 h-5 text-[#7A8C80]" />
                <span className="font-['Space_Mono'] text-sm text-[#7A8C80]">Node-Beta (degraded)</span>
              </div>
            </div>

            {/* Security */}
            <div className="flex flex-col gap-6">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#7A8C80] border-b editorial-border-dark pb-4">Security Gate</h4>
              <div className="bg-[#111A14]/90 backdrop-blur-sm p-8 editorial-border-dark flex flex-col items-center justify-center text-center gap-4 h-full">
                <Shield className="w-8 h-8 text-[#2A9D60]" strokeWidth={1.5} style={{ filter: 'drop-shadow(0 0 6px rgba(42,157,96,0.3))' }} />
                <span className="font-editorial text-xl text-[#E8E4DC]">SecureGate-1</span>
                <span className="text-xs uppercase tracking-widest text-[#2A9D60]">Hardware Locked</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 & 6. Hardware Adapter & Audit Trail */}
      <section className="relative w-full py-24 border-t editorial-border-dark">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cinematic-dark z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-audit.png')] bg-cover bg-center bg-no-repeat opacity-20 mix-blend-screen grayscale"></div>
        </div>

        <div className="max-w-6xl mx-auto px-8 relative z-10 grid grid-cols-12 gap-16">
          
          {/* Hardware Adapter */}
          <div className="col-span-5 flex flex-col justify-center">
            <h2 className="font-editorial text-4xl font-medium text-[#E8E4DC] mb-8">Hardware Adapter</h2>
            <div className="bg-[#111A14]/80 backdrop-blur-sm p-12 editorial-border-dark flex flex-col items-center justify-center text-center gap-6" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
              <div className="w-16 h-16 rounded-full bg-[#0A0F0D] editorial-border-dark flex items-center justify-center mb-2">
                <Lock className="w-6 h-6 text-[#7A8C80]" />
              </div>
              <p className="font-editorial text-2xl text-[#E8E4DC]">Hardware adapter locked</p>
              <p className="text-sm text-[#7A8C80] max-w-xs leading-relaxed">Command must pass governance gate before physical execution is permitted.</p>
            </div>
          </div>

          {/* Audit Trail */}
          <div className="col-span-7">
            <div className="flex items-center justify-between mb-8 pb-4 border-b editorial-border-dark">
              <h2 className="font-editorial text-3xl font-medium text-[#E8E4DC]">Immutable Ledger</h2>
              <FileText className="w-5 h-5 text-[#7A8C80]" />
            </div>
            
            <div className="flex flex-col gap-6">
              {[
                { status: 'BLOCKED', title: 'Servo-7 override', detail: 'Authority violation', time: '2 min ago', type: 'error' },
                { status: 'PASSED', title: 'Query device states', detail: 'All articles satisfied', time: '8 min ago', type: 'success' },
                { status: 'BLOCKED', title: 'Emergency bypass request', detail: 'Identity unverified', time: '15 min ago', type: 'error' }
              ].map((log, i) => (
                <div key={i} className="bg-[#111A14]/80 backdrop-blur-sm p-6 editorial-border-dark flex items-start gap-6">
                  <div className="w-24 shrink-0">
                    <span className={`text-xs font-medium tracking-widest uppercase ${log.type === 'error' ? 'text-[#E07020]' : 'text-[#2A9D60]'}`}>
                      [{log.status}]
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-editorial text-xl text-[#E8E4DC] mb-1">{log.title}</p>
                    <p className="font-['Space_Mono'] text-sm text-[#7A8C80]">{log.detail}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="text-xs text-[#7A8C80] tracking-wider">{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Metrics Strip */}
      <footer className="w-full bg-[#0A0F0D] py-4 border-t editorial-border-dark">
        <div className="max-w-[1920px] mx-auto px-8 flex justify-between items-center text-[11px] uppercase tracking-[0.2em] text-[#5A6C60]">
          <div className="flex items-center gap-8">
            <span>SceptreSpan Ops</span>
            <span>v2.4.0</span>
          </div>
          <div className="flex items-center gap-12">
            <span>Commands Today: 47</span>
            <span>Passed: 31</span>
            <span>Blocked: 16</span>
            <span>Pass Rate: 66%</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
