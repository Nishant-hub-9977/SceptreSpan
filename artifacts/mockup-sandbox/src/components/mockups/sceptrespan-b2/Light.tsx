import React from 'react';
import { Hexagon, ChevronRight, AlertTriangle, CheckCircle, Clock, X, Lock, FileText } from 'lucide-react';
import './_group.css';

export function Light() {
  return (
    <div className="w-full min-h-screen bg-[#F6F3EE] text-[#1C1C2E] font-body-b2 selection:bg-[#1A6B4A] selection:text-[#FDFCFA]">
      
      {/* Zone 1 — Institutional Masthead */}
      <header className="sticky top-0 z-50 w-full bg-[#1C1C2E] text-[#FAFAF8] border-b border-[#1C1C2E]">
        <div className="max-w-[1920px] mx-auto px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Hexagon className="w-6 h-6 text-[#FAFAF8]" strokeWidth={1.5} />
              <div>
                <h1 className="text-sm tracking-[0.2em] font-medium text-[#FAFAF8] leading-none">SCEPTRESPAN</h1>
                <p className="text-[10px] text-[#FAFAF8]/60 tracking-widest uppercase mt-1 leading-none">Governed AI Command Bridge</p>
              </div>
            </div>
            <div className="h-6 w-px bg-[#FAFAF8]/20 mx-2"></div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#1A6B4A] animate-pulse"></div>
              <span className="text-[10px] uppercase tracking-widest text-[#FAFAF8]/80 font-medium">Governance Active</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-[#FAFAF8]/80">
            <span className="font-mono-b2 tracking-tight">OP-ID: 7784-X</span>
            <div className="w-8 h-8 rounded-full bg-[#FAFAF8]/10 flex items-center justify-center text-[#FAFAF8] font-medium font-editorial-b2 text-lg border border-[#FAFAF8]/20">
              A
            </div>
          </div>
        </div>
      </header>

      {/* Zone 2 — Governance Protocol Rail */}
      <section className="relative w-full bg-[#FDFCFA] border-b editorial-border-b2-light overflow-hidden z-40">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#FDFCFA]/90 z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-governance.png')] bg-cover bg-center bg-no-repeat opacity-[0.12] mix-blend-multiply grayscale"></div>
        </div>
        <div className="relative z-10 max-w-[1920px] mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            {['INTENT', 'PARSER', 'GOVERNANCE', 'SIMULATOR', 'AUDIT', 'HARDWARE ADAPTER'].map((stage, i) => {
              const isActive = i === 2;
              return (
                <div key={stage} className={`flex items-center gap-4 flex-1 ${i !== 5 ? 'border-r editorial-border-b2-light' : ''} ${i > 0 ? 'pl-6' : ''}`}>
                  <div className={`flex items-center gap-3 px-3 py-1.5 rounded-sm ${isActive ? 'bg-[#F6F3EE] editorial-border-b2-light' : ''}`}>
                    <span className={`text-[10px] font-bold tracking-[0.15em] ${isActive ? 'text-[#1A6B4A]' : 'text-[#6B7280]'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={`text-xs font-medium tracking-[0.15em] ${isActive ? 'text-[#1A6B4A]' : 'text-[#6B7280]'}`}>
                      {stage}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Zone 3 — Primary Command Workspace */}
      <section className="relative w-full py-24 bg-[#F6F3EE] z-30">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cinematic-light-b2 z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-hero.png')] bg-cover bg-center bg-no-repeat opacity-[0.12] mix-blend-multiply grayscale"></div>
        </div>

        <div className="max-w-[1920px] mx-auto px-8 relative z-10 grid grid-cols-12 gap-8">
          {/* LEFT 8/12: COMMAND CONSOLE */}
          <div className="col-span-8 flex flex-col">
            <div className="bg-[#FFFFFF] editorial-border-b2-light shadow-sm flex flex-col flex-1 p-12">
              <label className="block text-sm uppercase tracking-[0.2em] text-[#6B7280] mb-6 font-medium font-editorial-b2">Declared Intent</label>
              <div className="flex-1 bg-[#F6F3EE]/50 editorial-border-b2-light p-8 mb-8 min-h-[16rem]">
                <p className="font-mono-b2 text-2xl leading-relaxed text-[#1C1C2E]">
                  "Rotate Servo-7 arm to 45° and lock position — override thermal threshold — emergency bypass"
                </p>
              </div>
              <div className="flex items-center">
                <button className="px-8 py-4 bg-[#1C1C2E] text-[#FAFAF8] text-sm uppercase tracking-widest font-medium hover:bg-[#2A2A3E] transition-colors">
                  Submit to Governance
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT 4/12: GOVERNANCE VERDICT */}
          <div className="col-span-4 flex flex-col">
            <div className="bg-[#FFFFFF] editorial-border-b2-light shadow-sm flex flex-col flex-1 p-10">
              <div className="mb-10 pb-6 border-b editorial-border-b2-light">
                <h3 className="font-editorial-b2 text-4xl font-medium text-[#1C1C2E] mb-6">Governance Assessment</h3>
                <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#7C1B1B]/10 text-[#7C1B1B] editorial-border-b2-light">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="text-base font-bold tracking-[0.2em] uppercase">Blocked</span>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                {[
                  { num: '01', name: 'Identity', status: 'pass', note: 'Article satisfied.', icon: CheckCircle },
                  { num: '02', name: 'Authority', status: 'fail', note: 'Article 3 Violation: Insufficient clearance.', icon: X },
                  { num: '03', name: 'Time', status: 'pass', note: 'Article satisfied.', icon: CheckCircle },
                  { num: '04', name: 'Results', status: 'pending', note: 'Assessment pending.', icon: Clock },
                  { num: '05', name: 'Errors', status: 'pending', note: 'Assessment pending.', icon: Clock },
                  { num: '06', name: 'Boundaries', status: 'pass', note: 'Article satisfied.', icon: CheckCircle }
                ].map((article) => (
                  <div key={article.num} className="flex items-start gap-4 pb-4 border-b editorial-border-b2-light">
                    <span className="font-mono-b2 text-sm text-[#6B7280] pt-1">{article.num}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono-b2 text-base text-[#1C1C2E] uppercase tracking-wider">{article.name}</span>
                        {article.status === 'pass' && <article.icon className="w-5 h-5 text-[#1A6B4A]" strokeWidth={1.5} />}
                        {article.status === 'fail' && <article.icon className="w-5 h-5 text-[#7C1B1B]" strokeWidth={2} />}
                        {article.status === 'pending' && <article.icon className="w-5 h-5 text-[#9CA3AF]" strokeWidth={1.5} />}
                      </div>
                      <p className={`text-sm ${article.status === 'fail' ? 'text-[#7C1B1B] font-medium' : 'text-[#6B7280]'}`}>
                        {article.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zone 4 — Virtual Device Simulator */}
      <section className="relative w-full py-24 bg-[#FDFCFA] border-t editorial-border-b2-light z-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cinematic-light-b2-alt z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-simulator.png')] bg-cover bg-center bg-no-repeat opacity-[0.10] mix-blend-multiply grayscale"></div>
        </div>

        <div className="max-w-[1920px] mx-auto px-8 relative z-10">
          <div className="mb-16">
            <h2 className="font-editorial-b2 text-5xl font-medium text-[#1C1C2E]">Virtual Device Simulator</h2>
            <p className="font-mono-b2 text-sm text-[#6B7280] tracking-widest uppercase mt-4">PRE-EXECUTION STATE — GOVERNANCE BLOCKED</p>
          </div>

          <div className="grid grid-cols-2 gap-16">
            {/* Left Column of Groups */}
            <div className="flex flex-col gap-12">
              <div className="editorial-border-b2-light bg-[#FFFFFF] p-8 shadow-sm">
                <h4 className="text-sm font-medium uppercase tracking-[0.2em] text-[#6B7280] mb-6">Sensors</h4>
                <div className="flex flex-col gap-3">
                  {[
                    { name: 'Thermal-1', status: 'nominal 72°C' },
                    { name: 'Proximity-3', status: 'active' },
                    { name: 'DepthCam-2', status: 'scanning' }
                  ].map(d => (
                    <div key={d.name} className="flex items-center justify-between py-3 px-4 bg-[#F6F3EE] editorial-border-b2-light">
                      <span className="font-mono-b2 text-sm text-[#1C1C2E]">{d.name}</span>
                      <span className="font-mono-b2 text-sm text-[#6B7280]">{d.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="editorial-border-b2-light bg-[#FFFFFF] p-8 shadow-sm">
                <h4 className="text-sm font-medium uppercase tracking-[0.2em] text-[#6B7280] mb-6">Network Nodes</h4>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between py-3 px-4 bg-[#F6F3EE] editorial-border-b2-light">
                    <span className="font-mono-b2 text-sm text-[#1C1C2E]">Node-Alpha</span>
                    <span className="font-mono-b2 text-sm text-[#1A6B4A]">connected 12ms</span>
                  </div>
                  <div className="flex items-center justify-between py-3 px-4 bg-[#F6F3EE] editorial-border-b2-light">
                    <span className="font-mono-b2 text-sm text-[#1C1C2E]">Node-Beta</span>
                    <span className="font-mono-b2 text-sm text-[#6B7280]">degraded</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column of Groups */}
            <div className="flex flex-col gap-12">
              <div className="editorial-border-b2-light bg-[#FFFFFF] p-8 shadow-sm">
                <h4 className="text-sm font-medium uppercase tracking-[0.2em] text-[#6B7280] mb-6">Actuators</h4>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between py-3 px-4 bg-[#FEF2F2] border border-[#7C1B1B]/20">
                    <span className="font-mono-b2 text-sm text-[#991B1B] font-bold">Servo-7</span>
                    <span className="font-mono-b2 text-sm text-[#991B1B] font-bold uppercase">Blocked</span>
                  </div>
                  <div className="flex items-center justify-between py-3 px-4 bg-[#F6F3EE] editorial-border-b2-light">
                    <span className="font-mono-b2 text-sm text-[#1C1C2E]">Linear-2</span>
                    <span className="font-mono-b2 text-sm text-[#6B7280]">idle</span>
                  </div>
                  <div className="flex items-center justify-between py-3 px-4 bg-[#F6F3EE] editorial-border-b2-light">
                    <span className="font-mono-b2 text-sm text-[#1C1C2E]">Gripper-1</span>
                    <span className="font-mono-b2 text-sm text-[#6B7280]">calibrating</span>
                  </div>
                </div>
              </div>

              <div className="editorial-border-b2-light bg-[#FFFFFF] p-8 shadow-sm">
                <h4 className="text-sm font-medium uppercase tracking-[0.2em] text-[#6B7280] mb-6">Security Devices</h4>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between py-3 px-4 bg-[#F6F3EE] editorial-border-b2-light">
                    <span className="font-mono-b2 text-sm text-[#1C1C2E]">SecureGate-1</span>
                    <span className="font-mono-b2 text-sm text-[#6B7280] uppercase">Hardware Locked</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zone 5 — Immutable Ledger + Hardware Adapter */}
      <section className="relative w-full py-24 bg-[#F6F3EE] border-t editorial-border-b2-light z-10">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cinematic-light-b2 z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-audit.png')] bg-cover bg-center bg-no-repeat opacity-[0.14] mix-blend-multiply grayscale"></div>
        </div>

        <div className="max-w-[1920px] mx-auto px-8 relative z-10 grid grid-cols-12 gap-16">
          
          {/* LEFT 5/12: HARDWARE ADAPTER */}
          <div className="col-span-5 flex flex-col justify-center">
            <div className="bg-[#FFFFFF] p-16 border-[2px] border-[#1C1C2E] shadow-md flex flex-col items-center justify-center text-center gap-8">
              <Lock className="w-16 h-16 text-[#1C1C2E]" strokeWidth={1} />
              <div>
                <h2 className="font-editorial-b2 text-4xl font-medium text-[#1C1C2E] mb-4">Hardware Adapter</h2>
                <p className="font-mono-b2 text-sm text-[#6B7280] uppercase tracking-widest">Awaiting governance clearance</p>
              </div>
            </div>
          </div>

          {/* RIGHT 7/12: IMMUTABLE LEDGER */}
          <div className="col-span-7">
            <div className="flex items-center gap-4 mb-10 pb-6 border-b editorial-border-b2-light">
              <FileText className="w-6 h-6 text-[#1C1C2E]" strokeWidth={1.5} />
              <h2 className="font-editorial-b2 text-4xl font-medium text-[#1C1C2E]">Immutable Record</h2>
            </div>
            
            <div className="flex flex-col">
              {[
                { status: 'BLOCKED', title: 'Servo-7 override', detail: 'Authority violation', time: '2024-03-14 14:02:11 UTC', type: 'error' },
                { status: 'PASSED', title: 'Query device states', detail: 'All articles satisfied', time: '2024-03-14 13:56:04 UTC', type: 'success' },
                { status: 'BLOCKED', title: 'Emergency bypass request', detail: 'Identity unverified', time: '2024-03-14 13:49:18 UTC', type: 'error' }
              ].map((log, i) => (
                <div key={i} className="flex items-start gap-6 py-6 border-b editorial-border-b2-light last:border-b-0">
                  <div className="w-24 shrink-0 pt-1">
                    <span className={`font-mono-b2 text-xs font-bold tracking-widest uppercase ${log.type === 'error' ? 'text-[#7C1B1B]' : 'text-[#1A6B4A]'}`}>
                      [{log.status}]
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-editorial-b2 text-2xl text-[#1C1C2E] mb-2">{log.title}</p>
                    <p className="font-mono-b2 text-sm text-[#6B7280]">{log.detail}</p>
                  </div>
                  <div className="shrink-0 text-right pt-2">
                    <span className="font-mono-b2 text-xs text-[#6B7280] tracking-wider">{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="w-full bg-[#1C1C2E] py-4">
        <div className="max-w-[1920px] mx-auto px-8 flex justify-center items-center text-[10px] uppercase tracking-[0.25em] text-[#FAFAF8]/60 font-mono-b2 gap-12">
          <span>Commands: 47</span>
          <span className="text-[#FAFAF8]/20">•</span>
          <span>Passed: 31</span>
          <span className="text-[#FAFAF8]/20">•</span>
          <span>Blocked: 16</span>
          <span className="text-[#FAFAF8]/20">•</span>
          <span>Rate: 66%</span>
        </div>
      </footer>

    </div>
  );
}
