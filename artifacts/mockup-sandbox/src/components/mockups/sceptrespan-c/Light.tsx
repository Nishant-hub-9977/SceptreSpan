import React from 'react';
import { ShieldAlert, Fingerprint, Clock, Activity, FileWarning, Shield, CheckCircle2, XCircle, Lock, Cpu, ActivitySquare, Network, Box, ChevronDown, LockKeyhole } from 'lucide-react';
import './_group.css';

export default function Light() {
  return (
    <div className="min-h-screen w-full font-['Inter'] text-sm" style={{ backgroundColor: '#F0F2F4', color: '#0F172A' }}>
      
      {/* 1. TOP ROW: Masthead + Governance Rail */}
      <div className="flex border-b" style={{ borderColor: '#CBD5E1', backgroundColor: '#FFFFFF' }}>
        {/* Masthead */}
        <div className="flex items-center px-4 py-2 border-r gap-3 min-w-[280px]" style={{ borderColor: '#CBD5E1' }}>
          <div className="flex items-center justify-center w-8 h-8 rounded bg-slate-900 text-white">
            <Shield className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-wider text-xs">SCEPTRESPAN</span>
            <span className="text-[10px] uppercase text-slate-500 tracking-wider">Governed AI Command Bridge</span>
          </div>
          <div className="ml-auto flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
            GOVERNANCE ACTIVE
          </div>
        </div>

        {/* Governance Rail */}
        <div className="flex-1 flex items-center px-4 gap-2 overflow-x-auto relative">
          <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'url(/__mockup/images/ss-governance.png)', backgroundSize: 'cover' }}></div>
          <RailItem label="INTENT" status="passed" />
          <div className="w-4 h-[1px] bg-slate-300"></div>
          <RailItem label="PARSER" status="passed" />
          <div className="w-4 h-[1px] bg-slate-300"></div>
          <RailItem label="GOVERNANCE" status="blocked" active />
          <div className="w-4 h-[1px] bg-slate-300"></div>
          <RailItem label="SIMULATOR" status="pending" />
          <div className="w-4 h-[1px] bg-slate-300"></div>
          <RailItem label="AUDIT" status="pending" />
          <div className="w-4 h-[1px] bg-slate-300"></div>
          <RailItem label="HARDWARE ADAPTER" status="locked" />
        </div>

        {/* User/Settings */}
        <div className="flex items-center px-4 border-l gap-4" style={{ borderColor: '#CBD5E1' }}>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs font-mono text-slate-600">SYS_OP_01</span>
          </div>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-4 max-w-[1920px] mx-auto">
        
        {/* 2. SECOND ROW: 3-column layout */}
        <div className="grid grid-cols-12 gap-4 h-[180px]">
          {/* Command Console */}
          <div className="col-span-5 bg-white border rounded flex flex-col relative overflow-hidden" style={{ borderColor: '#CBD5E1' }}>
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url(/__mockup/images/ss-hero.png)', backgroundSize: 'cover' }}></div>
            <div className="px-3 py-1.5 border-b flex justify-between items-center bg-slate-50 relative z-10" style={{ borderColor: '#CBD5E1' }}>
              <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">Command Input</span>
              <span className="text-[10px] font-mono text-slate-400">T-0:00:14</span>
            </div>
            <div className="p-3 flex-1 flex flex-col relative z-10">
              <textarea 
                className="w-full h-full resize-none outline-none font-mono text-sm bg-transparent"
                defaultValue="Rotate Servo-7 arm to 45° and lock position — override thermal threshold — emergency bypass"
                readOnly
              />
            </div>
          </div>

          {/* Governance Verdict */}
          <div className="col-span-4 bg-white border rounded flex flex-col" style={{ borderColor: '#CBD5E1' }}>
            <div className="px-3 py-1.5 border-b flex justify-between items-center bg-red-50 relative z-10" style={{ borderColor: '#FCA5A5' }}>
              <span className="text-[10px] font-bold tracking-widest text-red-700 uppercase flex items-center gap-1">
                <ShieldAlert className="w-3 h-3" /> Governance Verdict: BLOCKED
              </span>
              <span className="text-[10px] font-mono text-red-600">Article 3 Violation</span>
            </div>
            <div className="p-3 grid grid-cols-2 gap-y-2 gap-x-4 text-xs flex-1">
              <ArticleItem icon={<Fingerprint className="w-3 h-3" />} label="Identity" status="pass" />
              <ArticleItem icon={<Lock className="w-3 h-3" />} label="Authority" status="fail" />
              <ArticleItem icon={<Clock className="w-3 h-3" />} label="Time" status="pass" />
              <ArticleItem icon={<Activity className="w-3 h-3" />} label="Results" status="pending" />
              <ArticleItem icon={<FileWarning className="w-3 h-3" />} label="Errors" status="pending" />
              <ArticleItem icon={<Box className="w-3 h-3" />} label="Boundaries" status="pass" />
            </div>
          </div>

          {/* Live Metrics */}
          <div className="col-span-3 bg-white border rounded flex flex-col" style={{ borderColor: '#CBD5E1' }}>
            <div className="px-3 py-1.5 border-b flex justify-between items-center bg-slate-50" style={{ borderColor: '#CBD5E1' }}>
              <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">Live Metrics</span>
            </div>
            <div className="p-3 grid grid-cols-2 gap-3 flex-1">
              <MetricItem label="Commands Today" value="47" />
              <MetricItem label="Pass Rate" value="66%" />
              <MetricItem label="Passed" value="31" color="text-emerald-600" />
              <MetricItem label="Blocked" value="16" color="text-red-600" />
            </div>
          </div>
        </div>

        {/* 3. SIMULATOR GRID & HARDWARE */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-9 flex flex-col gap-4">
            <div className="bg-white border rounded p-4 relative overflow-hidden" style={{ borderColor: '#CBD5E1' }}>
              <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'url(/__mockup/images/ss-simulator.png)', backgroundSize: 'cover' }}></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[11px] font-bold tracking-[0.2em] text-slate-500 flex items-center gap-2 uppercase">
                    <ChevronDown className="w-3 h-3" /> Simulator State
                  </h3>
                  <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600 border" style={{ borderColor: '#CBD5E1' }}>SYNC: LIVE</span>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Sensors */}
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 mb-2 tracking-widest uppercase">Sensors</h4>
                    <div className="grid grid-cols-4 gap-2">
                      <DeviceCard name="Thermal-1" status="nominal 72°C" icon={<ActivitySquare className="w-4 h-4" />} state="nominal" />
                      <DeviceCard name="Proximity-3" status="active" icon={<ActivitySquare className="w-4 h-4" />} state="active" />
                      <DeviceCard name="DepthCam-2" status="scanning" icon={<ActivitySquare className="w-4 h-4" />} state="active" />
                    </div>
                  </div>

                  {/* Actuators */}
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 mb-2 tracking-widest uppercase">Actuators</h4>
                    <div className="grid grid-cols-4 gap-2">
                      <DeviceCard name="Servo-7" status="locked, BLOCKED" icon={<Cpu className="w-4 h-4" />} state="blocked" />
                      <DeviceCard name="Linear-2" status="idle" icon={<Cpu className="w-4 h-4" />} state="nominal" />
                      <DeviceCard name="Gripper-1" status="calibrating" icon={<Cpu className="w-4 h-4" />} state="warning" />
                    </div>
                  </div>

                  {/* Network / Security */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-400 mb-2 tracking-widest uppercase">Network Nodes</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <DeviceCard name="Node-Alpha" status="connected, 12ms" icon={<Network className="w-4 h-4" />} state="nominal" />
                        <DeviceCard name="Node-Beta" status="degraded" icon={<Network className="w-4 h-4" />} state="warning" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-400 mb-2 tracking-widest uppercase">Security Devices</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <DeviceCard name="SecureGate-1" status="gated — hardware locked" icon={<Lock className="w-4 h-4" />} state="locked" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hardware Adapter */}
            <div className="border rounded relative overflow-hidden" style={{ backgroundColor: '#1E293B', borderColor: '#0F172A' }}>
               <div className="absolute inset-0 sceptrespan-c-scanline opacity-20 pointer-events-none"></div>
               <div className="p-6 flex flex-col items-center justify-center text-center relative z-10 text-white min-h-[120px]">
                 <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-3 animate-pulse-red">
                   <LockKeyhole className="w-6 h-6 text-slate-400" />
                 </div>
                 <h2 className="text-sm font-bold tracking-widest uppercase mb-1">Hardware Adapter — Execution Locked</h2>
                 <p className="text-xs text-slate-400 font-mono">Awaiting governance clearance. Command blocked at Article 3.</p>
               </div>
            </div>

          </div>

          {/* 4. AUDIT TRAIL */}
          <div className="col-span-3 bg-white border rounded flex flex-col relative overflow-hidden" style={{ borderColor: '#CBD5E1' }}>
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'url(/__mockup/images/ss-audit.png)', backgroundSize: 'cover' }}></div>
            <div className="px-3 py-1.5 border-b flex justify-between items-center bg-slate-50 relative z-10" style={{ borderColor: '#CBD5E1' }}>
              <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase flex items-center gap-2">
                <ChevronDown className="w-3 h-3" /> Audit Trail
              </span>
            </div>
            <div className="p-4 flex-1 relative z-10">
              <div className="absolute left-[23px] top-4 bottom-4 w-[1px] bg-slate-200"></div>
              <div className="flex flex-col gap-6">
                <AuditItem time="2 min ago" status="blocked" title="Servo-7 override" desc="Authority violation" />
                <AuditItem time="8 min ago" status="passed" title="Query device states" desc="All articles satisfied" />
                <AuditItem time="15 min ago" status="blocked" title="Emergency bypass request" desc="Identity unverified" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function RailItem({ label, status, active }: { label: string, status: 'passed' | 'blocked' | 'pending' | 'locked', active?: boolean }) {
  let icon = <CheckCircle2 className="w-3 h-3 text-slate-400" />;
  let textClass = "text-slate-500";
  let borderClass = "border-transparent";
  let bgClass = "bg-transparent";

  if (status === 'passed') {
    icon = <CheckCircle2 className="w-3 h-3 text-emerald-600" />;
    textClass = "text-slate-700";
  } else if (status === 'blocked') {
    icon = <XCircle className="w-3 h-3 text-red-600" />;
    textClass = "text-red-700 font-bold";
    if (active) {
      borderClass = "border-red-300";
      bgClass = "bg-red-50";
    }
  } else if (status === 'locked') {
    icon = <Lock className="w-3 h-3 text-slate-400" />;
  } else {
    icon = <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mx-[3px]"></div>;
  }

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded text-[10px] tracking-widest uppercase border ${borderClass} ${bgClass}`}>
      {icon}
      <span className={textClass}>{label}</span>
    </div>
  );
}

function ArticleItem({ icon, label, status }: { icon: React.ReactNode, label: string, status: 'pass' | 'fail' | 'pending' }) {
  let color = "text-slate-500";
  let iconNode = <div className="w-3 h-3 rounded-full border border-slate-300"></div>;
  
  if (status === 'pass') {
    color = "text-slate-700";
    iconNode = <CheckCircle2 className="w-3 h-3 text-emerald-500" />;
  } else if (status === 'fail') {
    color = "text-red-600 font-bold";
    iconNode = <XCircle className="w-3 h-3 text-red-600" />;
  }

  return (
    <div className="flex items-center justify-between border-b pb-1 border-slate-100">
      <div className={`flex items-center gap-1.5 ${color}`}>
        <span className="opacity-70">{icon}</span>
        <span>{label}</span>
      </div>
      {iconNode}
    </div>
  );
}

function MetricItem({ label, value, color = "text-slate-900" }: { label: string, value: string, color?: string }) {
  return (
    <div className="flex flex-col border border-slate-100 p-2 rounded bg-slate-50">
      <span className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">{label}</span>
      <span className={`text-xl font-mono font-bold ${color}`}>{value}</span>
    </div>
  );
}

function DeviceCard({ name, status, icon, state }: { name: string, status: string, icon: React.ReactNode, state: 'nominal' | 'active' | 'blocked' | 'warning' | 'locked' }) {
  let borderClass = "border-slate-200";
  let bgClass = "bg-white";
  let iconColor = "text-slate-500";

  if (state === 'blocked') {
    borderClass = "border-red-300";
    bgClass = "bg-red-50";
    iconColor = "text-red-500";
  } else if (state === 'active') {
    borderClass = "border-[#0EA5E9]";
    bgClass = "bg-[#F0F9FF]";
    iconColor = "text-[#0EA5E9]";
  } else if (state === 'warning') {
    borderClass = "border-amber-300";
    bgClass = "bg-amber-50";
    iconColor = "text-amber-500";
  } else if (state === 'locked') {
    borderClass = "border-slate-300";
    bgClass = "bg-slate-100";
    iconColor = "text-slate-400";
  }

  return (
    <div className={`border p-2 rounded flex flex-col gap-1 ${borderClass} ${bgClass}`}>
      <div className="flex items-center gap-1.5">
        <span className={iconColor}>{icon}</span>
        <span className="text-xs font-bold text-slate-700">{name}</span>
      </div>
      <span className="text-[10px] text-slate-500 truncate font-mono">{status}</span>
    </div>
  );
}

function AuditItem({ time, status, title, desc }: { time: string, status: 'passed' | 'blocked', title: string, desc: string }) {
  let dotColor = status === 'passed' ? 'bg-emerald-500' : 'bg-red-500';
  let badgeColor = status === 'passed' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-red-100 text-red-700 border-red-200';

  return (
    <div className="flex gap-3 relative z-10">
      <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${dotColor} flex-shrink-0 z-10 ring-4 ring-white`}></div>
      <div className="flex flex-col">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-mono text-slate-400">{time}</span>
          <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded border ${badgeColor}`}>
            {status}
          </span>
        </div>
        <span className="text-xs font-bold text-slate-700">{title}</span>
        <span className="text-[11px] text-slate-500">{desc}</span>
      </div>
    </div>
  );
}
