import React from 'react';
import { Hexagon, ChevronRight, AlertTriangle, CheckCircle, Clock, X, Lock, FileText } from 'lucide-react';
import './_group.css';

export function Dark() {
  return (
    <div className="w-full min-h-screen bg-[#0A0F0D] text-[#E8E4DC] font-body-b2 selection:bg-[#2A9D60] selection:text-[#0A0F0D]">
      
      {/* Zone 1 — Institutional Masthead */}
      <header className="sticky top-0 z-50 w-full bg-[#0A0F0D] text-[#E8E4DC] border-b border-[rgba(0,196,180,0.2)]">
        <div className="max-w-[1920px] mx-auto px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Hexagon className="w-6 h-6 text-[#E8E4DC]" strokeWidth={1.5} />
              <div>
                <h1 className="text-sm tracking-[0.2em] font-medium text-[#E8E4DC] leading-none">SCEPTRESPAN</h1>
                <p className="text-[10px] text-[#7A8C80] tracking-widest uppercase mt-1 leading-none">Governed AI Command Bridge</p>
              </div>
            </div>
            <div className="h-6 w-px bg-[rgba(0,196,180,0.2)] mx-2"></div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#2A9D60] animate-pulse" style={{ boxShadow: '0 0 6px #2A9D60' }}></div>
              <span className="text-[10px] uppercase tracking-widest text-[#E8E4DC]/80 font-medium">Governance Active</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-[#7A8C80]">
            <span className="font-mono-b2 tracking-tight">OP-ID: 7784-X</span>
            <div className="w-8 h-8 rounded-full bg-[#111A14] flex items-center justify-center text-[#E8E4DC] font-medium font-editorial-b2 text-lg border border-[rgba(0,196,180,0.3)]">
              A
            </div>
          </div>
        </div>
      </header>

      {/* Zone 2 — Governance Protocol Rail */}
      <section className="relative w-full bg-[#0D1410] border-b editorial-border-b2-dark overflow-hidden z-40">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#0D1410]/90 z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-governance.png')] bg-cover bg-center bg-no-repeat opacity-[0.09] grayscale"></div>
        </div>
        <div className="relative z-10 max-w-[1920px] mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            {['INTENT', 'PARSER', 'GOVERNANCE', 'SIMULATOR', 'AUDIT', 'HARDWARE ADAPTER'].map((stage, i) => {
              const isActive = i === 2;
              return (
                <div key={stage} className={`flex items-center gap-4 flex-1 ${i !== 5 ? 'border-r editorial-border-b2-dark' : ''} ${i > 0 ? 'pl-6' : ''}`}>
                  <div className={`flex items-center gap-3 px-3 py-1.5 rounded-sm ${isActive ? 'bg-[#0A0F0D] editorial-border-b2-dark' : ''}`}>
                    <span className={`text-[10px] font-bold tracking-[0.15em] ${isActive ? 'text-[#2A9D60]' : 'text-[#7A8C80]'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={`text-xs font-medium tracking-[0.15em] ${isActive ? 'text-[#2A9D60]' : 'text-[#7A8C80]'}`}>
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
      <section className="relative w-full py-24 bg-[#0A0F0D] z-30">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cinematic-dark-b2 z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-hero.png')] bg-cover bg-center bg-no-repeat opacity-[0.09] grayscale"></div>
        </div>

        <div className="max-w-[1920px] mx-auto px-8 relative z-10 grid grid-cols-12 gap-8">
          {/* LEFT 8/12: COMMAND CONSOLE */}
          <div className="col-span-8 flex flex-col">
            <div className="bg-[#111A14] editorial-border-b2-dark shadow-xl flex flex-col flex-1 p-12">
              <label className="block text-sm uppercase tracking-[0.2em] text-[#7A8C80] mb-6 font-medium font-editorial-b2">Declared Intent</label>
              <div className="flex-1 bg-[#0A0F0D]/50 editorial-border-b2-dark p-8 mb-8 min-h-[16rem]">
                <p className="font-mono-b2 text-2xl leading-relaxed text-[#E8E4DC]">
                  "Rotate Servo-7 arm to 45° and lock position — override thermal threshold — emergency bypass"
                </p>
              </div>
              <div className="flex items-center">
                <button className="px-8 py-4 bg-[#E8E4DC] text-[#0A0F0D] text-sm uppercase tracking-widest font-medium hover:bg-[#FFFFFF] transition-colors">
                  Submit to Governance
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT 4/12: GOVERNANCE VERDICT */}
          <div className="col-span-4 flex flex-col">
            <div className="bg-[#111A14] editorial-border-b2-dark shadow-xl flex flex-col flex-1 p-10">
              <div className="mb-10 pb-6 border-b editorial-border-b2-dark">
                <h3 className="font-editorial-b2 text-4xl font-medium text-[#E8E4DC] mb-6">Governance Assessment</h3>
                <div className="inline-flex items-center gap-3 px-6 py-3 bg-[rgba(201,120,32,0.10)] text-[#C97820] border border-[#C97820]/30">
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
                  <div key={article.num} className="flex items-start gap-4 pb-4 border-b editorial-border-b2-dark">
                    <span className="font-mono-b2 text-sm text-[#7A8C80] pt-1">{article.num}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono-b2 text-base text-[#E8E4DC] uppercase tracking-wider">{article.name}</span>
                        {article.status === 'pass' && <article.icon className="w-5 h-5 text-[#2A9D60]" strokeWidth={1.5} />}
                        {article.status === 'fail' && <article.icon className="w-5 h-5 text-[#C97820]" strokeWidth={2} />}
                        {article.status === 'pending' && <article.icon className="w-5 h-5 text-[#4A6054]" strokeWidth={1.5} />}
                      </div>
                      <p className={`text-sm ${article.status === 'fail' ? 'text-[#C97820] font-medium' : 'text-[#7A8C80]'}`}>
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
      <section className="relative w-full py-24 bg-[#0D1410] border-t editorial-border-b2-dark z-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cinematic-dark-b2-alt z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-simulator.png')] bg-cover bg-center bg-no-repeat opacity-[0.07] grayscale"></div>
        </div>

        <div className="max-w-[1920px] mx-auto px-8 relative z-10">
          <div className="mb-16">
            <h2 className="font-editorial-b2 text-5xl font-medium text-[#E8E4DC]">Virtual Device Simulator</h2>
            <p className="font-mono-b2 text-sm text-[#7A8C80] tracking-widest uppercase mt-4">PRE-EXECUTION STATE — GOVERNANCE BLOCKED</p>
          </div>

          <div className="grid grid-cols-2 gap-16">
            {/* Left Column of Groups */}
            <div className="flex flex-col gap-12">
              <div className="editorial-border-b2-dark bg-[#111A14] p-8 shadow-xl">
                <h4 className="text-sm font-medium uppercase tracking-[0.2em] text-[#7A8C80] mb-6">Sensors</h4>
                <div className="flex flex-col gap-3">
                  {[
                    { name: 'Thermal-1', status: 'nominal 72°C' },
                    { name: 'Proximity-3', status: 'active' },
                    { name: 'DepthCam-2', status: 'scanning' }
                  ].map(d => (
                    <div key={d.name} className="flex items-center justify-between py-3 px-4 bg-[#0A0F0D] editorial-border-b2-dark">
                      <span className="font-mono-b2 text-sm text-[#E8E4DC]">{d.name}</span>
                      <span className="font-mono-b2 text-sm text-[#7A8C80]">{d.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="editorial-border-b2-dark bg-[#111A14] p-8 shadow-xl">
                <h4 className="text-sm font-medium uppercase tracking-[0.2em] text-[#7A8C80] mb-6">Network Nodes</h4>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between py-3 px-4 bg-[#0A0F0D] editorial-border-b2-dark">
                    <span className="font-mono-b2 text-sm text-[#E8E4DC]">Node-Alpha</span>
                    <span className="font-mono-b2 text-sm text-[#2A9D60]">connected 12ms</span>
                  </div>
                  <div className="flex items-center justify-between py-3 px-4 bg-[#0A0F0D] editorial-border-b2-dark">
                    <span className="font-mono-b2 text-sm text-[#E8E4DC]">Node-Beta</span>
                    <span className="font-mono-b2 text-sm text-[#7A8C80]">degraded</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column of Groups */}
            <div className="flex flex-col gap-12">
              <div className="editorial-border-b2-dark bg-[#111A14] p-8 shadow-xl">
                <h4 className="text-sm font-medium uppercase tracking-[0.2em] text-[#7A8C80] mb-6">Actuators</h4>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between py-3 px-4 bg-[rgba(201,120,32,0.10)] border border-[#C97820]/40 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C97820]"></div>
                    <span className="font-mono-b2 text-sm text-[#C97820] font-bold pl-2">Servo-7</span>
                    <span className="font-mono-b2 text-sm text-[#C97820] font-bold uppercase">Blocked</span>
                  </div>
                  <div className="flex items-center justify-between py-3 px-4 bg-[#0A0F0D] editorial-border-b2-dark">
                    <span className="font-mono-b2 text-sm text-[#E8E4DC]">Linear-2</span>
                    <span className="font-mono-b2 text-sm text-[#7A8C80]">idle</span>
                  </div>
                  <div className="flex items-center justify-between py-3 px-4 bg-[#0A0F0D] editorial-border-b2-dark">
                    <span className="font-mono-b2 text-sm text-[#E8E4DC]">Gripper-1</span>
                    <span className="font-mono-b2 text-sm text-[#7A8C80]">calibrating</span>
                  </div>
                </div>
              </div>

              <div className="editorial-border-b2-dark bg-[#111A14] p-8 shadow-xl">
                <h4 className="text-sm font-medium uppercase tracking-[0.2em] text-[#7A8C80] mb-6">Security Devices</h4>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between py-3 px-4 bg-[#0A0F0D] editorial-border-b2-dark">
                    <span className="font-mono-b2 text-sm text-[#E8E4DC]">SecureGate-1</span>
                    <span className="font-mono-b2 text-sm text-[#7A8C80] uppercase">Hardware Locked</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zone 5 — Immutable Ledger + Hardware Adapter */}
      <section className="relative w-full py-24 bg-[#0A0F0D] border-t editorial-border-b2-dark z-10">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cinematic-dark-b2 z-10"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/ss-audit.png')] bg-cover bg-center bg-no-repeat opacity-[0.09] grayscale"></div>
        </div>

        <div className="max-w-[1920px] mx-auto px-8 relative z-10 grid grid-cols-12 gap-16">
          
          {/* LEFT 5/12: HARDWARE ADAPTER */}
          <div className="col-span-5 flex flex-col justify-center">
            <div className="bg-[#000000] p-16 border border-[#C97820] shadow-[0_0_40px_rgba(201,120,32,0.15)] flex flex-col items-center justify-center text-center gap-8 relative overflow-hidden">
               <div className="absolute inset-0 bg-[rgba(201,120,32,0.03)] mix-blend-screen pointer-events-none"></div>
              <Lock className="w-16 h-16 text-[#C97820]" strokeWidth={1} />
              <div className="relative z-10">
                <h2 className="font-editorial-b2 text-4xl font-medium text-[#E8E4DC] mb-4">Hardware Adapter</h2>
                <p className="font-mono-b2 text-sm text-[#C97820] uppercase tracking-widest">Awaiting governance clearance</p>
              </div>
            </div>
          </div>

          {/* RIGHT 7/12: IMMUTABLE LEDGER */}
          <div className="col-span-7">
            <div className="flex items-center gap-4 mb-10 pb-6 border-b editorial-border-b2-dark">
              <FileText className="w-6 h-6 text-[#E8E4DC]" strokeWidth={1.5} />
              <h2 className="font-editorial-b2 text-4xl font-medium text-[#E8E4DC]">Immutable Record</h2>
            </div>
            
            <div className="flex flex-col">
              {[
                { status: 'BLOCKED', title: 'Servo-7 override', detail: 'Authority violation', time: '2024-03-14 14:02:11 UTC', type: 'error' },
                { status: 'PASSED', title: 'Query device states', detail: 'All articles satisfied', time: '2024-03-14 13:56:04 UTC', type: 'success' },
                { status: 'BLOCKED', title: 'Emergency bypass request', detail: 'Identity unverified', time: '2024-03-14 13:49:18 UTC', type: 'error' }
              ].map((log, i) => (
                <div key={i} className="flex items-start gap-6 py-6 border-b editorial-border-b2-dark last:border-b-0">
                  <div className="w-24 shrink-0 pt-1">
                    <span className={`font-mono-b2 text-xs font-bold tracking-widest uppercase ${log.type === 'error' ? 'text-[#C97820]' : 'text-[#2A9D60]'}`}>
                      [{log.status}]
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-editorial-b2 text-2xl text-[#E8E4DC] mb-2">{log.title}</p>
                    <p className="font-mono-b2 text-sm text-[#7A8C80]">{log.detail}</p>
                  </div>
                  <div className="shrink-0 text-right pt-2">
                    <span className="font-mono-b2 text-xs text-[#7A8C80] tracking-wider">{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="w-full bg-[#0A0F0D] py-4 border-t border-[rgba(0,196,180,0.2)]">
        <div className="max-w-[1920px] mx-auto px-8 flex justify-center items-center text-[10px] uppercase tracking-[0.25em] text-[#7A8C80] font-mono-b2 gap-12">
          <span>Commands: 47</span>
          <span className="text-[#7A8C80]/30">•</span>
          <span>Passed: 31</span>
          <span className="text-[#7A8C80]/30">•</span>
          <span>Blocked: 16</span>
          <span className="text-[#7A8C80]/30">•</span>
          <span>Rate: 66%</span>
        </div>
      </footer>

    </div>
  );
}
