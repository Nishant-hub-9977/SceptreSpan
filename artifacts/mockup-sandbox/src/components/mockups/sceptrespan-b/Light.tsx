import React from 'react';
import { Shield, ChevronRight, Hexagon, Activity, Lock, AlertTriangle, FileText, CheckCircle, Clock, Check, X, Server } from 'lucide-react';
import './_group.css';

export function Light() {
  return (
    <div className="w-full min-h-screen bg-[#F5F3EE] text-[#1C1C2E] font-['Inter'] selection:bg-[#1A6B4A] selection:text-[#FDFCFA]">
      
      {/* 1. Institutional Masthead */}
      <header className="relative w-full border-b editorial-border-light bg-[#FDFCFA]/90 backdrop-blur z-20 sticky top-0">
        <div className="max-w-[1920px] mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Hexagon className="w-8 h-8 text-[#1A6B4A]" strokeWidth={1.5} />
              <div>
                <h1 className="text-xl tracking-[0.2em] font-medium text-[#1C1C2E]">SCEPTRESPAN</h1>
                <p className="text-xs text-[#6B7280] tracking-widest uppercase mt-0.5">Governed AI Command Bridge</p>
              </div>
            </div>
            <div className="h-8 w-px bg-[#DDD8CF] mx-2"></div>
            <div className="flex items-center gap-2 px-3 py-1 bg-[#F5F3EE] editorial-border-light rounded-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-[#1A6B4A] animate-pulse"></div>
              <span className="text-[10px] uppercase tracking-widest text-[#1A6B4A] font-medium">Governance Active</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-[#6B7280]">
            <span className="font-['Space_Mono'] tracking-tight">OP-ID: 7784-X</span>
            <div className="w-8 h-8 rounded-full bg-[#DDD8CF] flex items-center justify-center text-[#1C1C2E] font-medium font-editorial text-lg">
              A
            </div>
          </div>
        </div>
      </header>

      {/* 2. Command Governance Rail */}
      <section className="w-full bg-[#FDFCFA] editorial-border-light border-b relative z-10">
        <div className="max-w-[1920px] mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            {['INTENT', 'PARSER', 'GOVERNANCE', 'SIMULATOR', 'AUDIT', 'HARDWARE ADAPTER'].map((stage, i) => (
              <div key={stage} className={`flex items-center gap-4 ${i === 2 ? 'opacity-100' : 'opacity-40'}`}>
                <div className={`text-xs font-medium tracking-[0.15em] ${i === 2 ? 'text-[#1A6B4A]' : 'text-[#6B7280]'}`}>
                  {String(i + 1).padStart(2, '0')} — {stage}
                </div>
                {i < 5 && <ChevronRight className="w-4 h-4 text-[#DDD8CF]" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Command Workspace */}
      <section className="relative w-full py-24">
        {/* Cinematic Backdrop */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cinematic-light z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-hero.png')] bg-cover bg-center bg-no-repeat opacity-15 mix-blend-multiply grayscale"></div>
        </div>

        <div className="max-w-5xl mx-auto px-8 relative z-10">
          <h2 className="font-editorial text-5xl font-medium text-[#1C1C2E] mb-12 text-center">Primary Directive</h2>
          
          <div className="bg-[#FDFCFA] p-10 editorial-border-light shadow-sm mb-12">
            <label className="block text-xs uppercase tracking-widest text-[#6B7280] mb-4 font-medium">Declared Intent</label>
            <p className="font-['Space_Mono'] text-xl leading-relaxed text-[#1C1C2E]">
              "Rotate Servo-7 arm to 45° and lock position — override thermal threshold — emergency bypass"
            </p>
          </div>

          <div className="bg-[#FDFCFA] p-10 editorial-border-light shadow-sm">
            <div className="flex items-center justify-between mb-8 pb-6 border-b editorial-border-light">
              <h3 className="font-editorial text-3xl font-medium text-[#1C1C2E]">Governance Assessment</h3>
              <div className="px-4 py-1.5 bg-[#8B1A1A]/10 text-[#8B1A1A] editorial-border-light rounded-sm flex items-center gap-2">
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
                <div key={article.name} className="flex flex-col gap-2 pb-4 border-b border-[#DDD8CF]/50">
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-xl font-medium text-[#1C1C2E]">{article.name}</span>
                    {article.status === 'pass' && <CheckCircle className="w-5 h-5 text-[#1A6B4A]" />}
                    {article.status === 'fail' && <X className="w-5 h-5 text-[#8B1A1A]" />}
                    {article.status === 'pending' && <Clock className="w-5 h-5 text-[#6B7280]" />}
                  </div>
                  {article.message && (
                    <p className="text-sm text-[#8B1A1A] font-medium">{article.message}</p>
                  )}
                  {article.status === 'pending' && (
                    <p className="text-sm text-[#6B7280] italic">Assessment pending resolution of prior articles.</p>
                  )}
                  {article.status === 'pass' && (
                    <p className="text-sm text-[#1A6B4A]">Article satisfied.</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Simulator Area */}
      <section className="relative w-full py-24 bg-[#FDFCFA] border-t editorial-border-light">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cinematic-light z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-simulator.png')] bg-cover bg-center bg-no-repeat opacity-10 mix-blend-multiply grayscale"></div>
        </div>

        <div className="max-w-[1920px] mx-auto px-16 relative z-10">
          <header className="mb-16 text-center">
            <h2 className="font-editorial text-4xl font-medium text-[#1C1C2E]">Virtual Device Simulator</h2>
            <p className="text-[#6B7280] mt-4 font-['Space_Mono'] text-sm">STATE: PRE-EXECUTION AUDIT</p>
          </header>

          <div className="grid grid-cols-4 gap-8">
            {/* Sensors */}
            <div className="flex flex-col gap-6">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#6B7280] border-b editorial-border-light pb-4">Sensors</h4>
              {['Thermal-1 (nominal 72°C)', 'Proximity-3 (active)', 'DepthCam-2 (scanning)'].map(d => (
                <div key={d} className="bg-[#F5F3EE] p-6 editorial-border-light flex flex-col gap-4">
                  <Activity className="w-5 h-5 text-[#1C1C2E]" />
                  <span className="font-['Space_Mono'] text-sm text-[#1C1C2E]">{d}</span>
                </div>
              ))}
            </div>
            
            {/* Actuators */}
            <div className="flex flex-col gap-6">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#6B7280] border-b editorial-border-light pb-4">Actuators</h4>
              <div className="bg-[#8B1A1A]/5 p-6 border border-[#8B1A1A]/20 flex flex-col gap-4">
                <AlertTriangle className="w-5 h-5 text-[#8B1A1A]" />
                <span className="font-['Space_Mono'] text-sm text-[#8B1A1A] font-medium">Servo-7 (locked, BLOCKED)</span>
              </div>
              {['Linear-2 (idle)', 'Gripper-1 (calibrating)'].map(d => (
                <div key={d} className="bg-[#F5F3EE] p-6 editorial-border-light flex flex-col gap-4">
                  <Activity className="w-5 h-5 text-[#1C1C2E]" />
                  <span className="font-['Space_Mono'] text-sm text-[#1C1C2E]">{d}</span>
                </div>
              ))}
            </div>

            {/* Network */}
            <div className="flex flex-col gap-6">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#6B7280] border-b editorial-border-light pb-4">Network</h4>
              <div className="bg-[#F5F3EE] p-6 editorial-border-light flex flex-col gap-4">
                <Server className="w-5 h-5 text-[#1A6B4A]" />
                <span className="font-['Space_Mono'] text-sm text-[#1A6B4A]">Node-Alpha (connected, 12ms)</span>
              </div>
              <div className="bg-[#F5F3EE] p-6 editorial-border-light flex flex-col gap-4">
                <Server className="w-5 h-5 text-[#6B7280]" />
                <span className="font-['Space_Mono'] text-sm text-[#6B7280]">Node-Beta (degraded)</span>
              </div>
            </div>

            {/* Security */}
            <div className="flex flex-col gap-6">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#6B7280] border-b editorial-border-light pb-4">Security Gate</h4>
              <div className="bg-[#FDFCFA] p-8 editorial-border-light shadow-sm flex flex-col items-center justify-center text-center gap-4 h-full">
                <Shield className="w-8 h-8 text-[#1A6B4A]" strokeWidth={1.5} />
                <span className="font-editorial text-xl text-[#1C1C2E]">SecureGate-1</span>
                <span className="text-xs uppercase tracking-widest text-[#1A6B4A]">Hardware Locked</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 & 6. Hardware Adapter & Audit Trail */}
      <section className="relative w-full py-24 border-t editorial-border-light">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cinematic-light z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-audit.png')] bg-cover bg-center bg-no-repeat opacity-15 mix-blend-multiply grayscale"></div>
        </div>

        <div className="max-w-6xl mx-auto px-8 relative z-10 grid grid-cols-12 gap-16">
          
          {/* Hardware Adapter */}
          <div className="col-span-5 flex flex-col justify-center">
            <h2 className="font-editorial text-4xl font-medium text-[#1C1C2E] mb-8">Hardware Adapter</h2>
            <div className="bg-[#FDFCFA] p-12 editorial-border-light shadow-sm flex flex-col items-center justify-center text-center gap-6">
              <div className="w-16 h-16 rounded-full bg-[#F5F3EE] flex items-center justify-center mb-2">
                <Lock className="w-6 h-6 text-[#1C1C2E]" />
              </div>
              <p className="font-editorial text-2xl text-[#1C1C2E]">Hardware adapter locked</p>
              <p className="text-sm text-[#6B7280] max-w-xs leading-relaxed">Command must pass governance gate before physical execution is permitted.</p>
            </div>
          </div>

          {/* Audit Trail */}
          <div className="col-span-7">
            <div className="flex items-center justify-between mb-8 pb-4 border-b editorial-border-light">
              <h2 className="font-editorial text-3xl font-medium text-[#1C1C2E]">Immutable Ledger</h2>
              <FileText className="w-5 h-5 text-[#6B7280]" />
            </div>
            
            <div className="flex flex-col gap-6">
              {[
                { status: 'BLOCKED', title: 'Servo-7 override', detail: 'Authority violation', time: '2 min ago', type: 'error' },
                { status: 'PASSED', title: 'Query device states', detail: 'All articles satisfied', time: '8 min ago', type: 'success' },
                { status: 'BLOCKED', title: 'Emergency bypass request', detail: 'Identity unverified', time: '15 min ago', type: 'error' }
              ].map((log, i) => (
                <div key={i} className="bg-[#FDFCFA] p-6 editorial-border-light flex items-start gap-6">
                  <div className="w-24 shrink-0">
                    <span className={`text-xs font-medium tracking-widest uppercase ${log.type === 'error' ? 'text-[#8B1A1A]' : 'text-[#1A6B4A]'}`}>
                      [{log.status}]
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-editorial text-xl text-[#1C1C2E] mb-1">{log.title}</p>
                    <p className="font-['Space_Mono'] text-sm text-[#6B7280]">{log.detail}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="text-xs text-[#6B7280] tracking-wider">{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Metrics Strip */}
      <footer className="w-full bg-[#F5F3EE] py-4 border-t editorial-border-light">
        <div className="max-w-[1920px] mx-auto px-8 flex justify-between items-center text-[11px] uppercase tracking-[0.2em] text-[#6B7280]">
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
