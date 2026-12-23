import { Activity, Building2, CheckCircle2, Droplets, Gauge, Smartphone, Waves } from 'lucide-react';

export function ProjectMockup({ type }) {
  if (type === 'iocl') {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-xl border border-violet-500/25 bg-[#06030b] p-4 flex items-center justify-center">
        <div className="absolute inset-0 bg-grid-pattern opacity-45" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(124,58,237,0.35), transparent 70%)',
          }}
        />
        {/* Mobile Phone Frame */}
        <div className="relative z-10 w-44 rounded-2xl border border-violet-400/40 bg-[#0e0819]/95 p-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.75),0_0_24px_rgba(124,58,237,0.28)]">
          <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-violet-500/40" />
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-violet-300">
              IOCL Control
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 border border-violet-400/30 px-1.5 py-0.5 font-mono text-[8px] text-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 pulse-dot" />
              MQTT
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between rounded-lg bg-[#160d26] border border-violet-500/20 px-2 py-1.5">
              <div className="flex items-center gap-1.5">
                <Gauge className="w-3 h-3 text-violet-400" />
                <span className="text-[9px] font-semibold text-violet-50">Flocculation</span>
              </div>
              <span className="h-3 w-6 rounded-full bg-violet-500 p-0.5 flex justify-end shadow-[0_0_8px_rgba(139,92,246,0.7)]">
                <span className="h-2 w-2 rounded-full bg-violet-50" />
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#160d26] border border-violet-500/20 px-2 py-1.5">
              <div className="flex items-center gap-1.5">
                <Droplets className="w-3 h-3 text-violet-300" />
                <span className="text-[9px] font-semibold text-violet-50">Coagulant</span>
              </div>
              <span className="font-mono text-[8px] font-semibold text-violet-300">
                ACTIVE
              </span>
            </div>
            <div className="rounded-lg border border-violet-500/25 px-2 py-1.5 flex items-center justify-between">
              <span className="font-mono text-[8px] text-violet-300/70">Op Log Sync</span>
              <CheckCircle2 className="w-3 h-3 text-violet-400" />
            </div>
          </div>
        </div>
        <div className="absolute right-4 bottom-4 z-10 hidden sm:flex items-center gap-1.5 rounded-lg border border-violet-400/30 bg-[#10091e]/90 px-2.5 py-1.5 shadow-[0_0_16px_rgba(124,58,237,0.22)]">
          <Smartphone className="w-3.5 h-3.5 text-violet-300" />
          <span className="font-mono text-[10px] font-medium text-violet-200">
            React Native
          </span>
        </div>
      </div>
    );
  }

  if (type === 'aqua') {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-xl border border-violet-500/25 bg-[#06030b] p-4 flex flex-col justify-between">
        <div className="absolute inset-0 bg-grid-pattern opacity-45" />
        <div className="relative z-10 rounded-xl border border-violet-400/35 bg-[#0e0819]/95 p-3 shadow-[0_12px_32px_rgba(0,0,0,0.75),0_0_24px_rgba(124,58,237,0.22)] h-full flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-violet-500/20 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-violet-700" />
              <span className="h-2 w-2 rounded-full bg-violet-500" />
              <span className="h-2 w-2 rounded-full bg-violet-300" />
              <span className="ml-1.5 font-mono text-[9px] font-semibold text-violet-200">
                aquafarm-dashboard
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 border border-violet-400/30 px-2 py-0.5 font-mono text-[8px] font-medium text-violet-200">
              <Waves className="w-2.5 h-2.5" />
              Live Stream
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-2">
            {[
              { k: 'Channel', v: 'MQTT' },
              { k: 'API State', v: '200 OK' },
              { k: 'View', v: 'Responsive' },
            ].map((m) => (
              <div
                key={m.k}
                className="rounded-lg bg-[#160d26] border border-violet-500/20 px-2 py-1.5"
              >
                <div className="font-mono text-[8px] text-violet-300/65">{m.k}</div>
                <div className="text-[10px] font-bold text-violet-50">{m.v}</div>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-[#090510] border border-violet-500/20 px-2 py-1.5 overflow-hidden">
            <svg viewBox="0 0 240 44" className="w-full h-10" aria-hidden="true">
              <defs>
                <linearGradient id="aquaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#4c1d95" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 30 Q 25 12, 50 24 T 100 18 T 150 26 T 200 12 T 240 20 L240 44 L0 44 Z"
                fill="url(#aquaFill)"
              />
              <path
                d="M0 30 Q 25 12, 50 24 T 100 18 T 150 26 T 200 12 T 240 20"
                fill="none"
                stroke="#a78bfa"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M0 34 Q 35 28, 70 30 T 140 28 T 210 24 T 240 28"
                fill="none"
                stroke="#ddd6fe"
                strokeWidth="1.4"
                strokeLinecap="round"
                className="dash-flow"
                opacity="0.7"
              />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-52 w-full overflow-hidden rounded-xl border border-violet-500/25 bg-[#06030b] p-4">
      <div className="absolute inset-0 bg-grid-pattern opacity-45" />
      <div className="relative z-10 rounded-xl border border-violet-400/35 bg-[#0e0819]/95 p-3 shadow-[0_12px_32px_rgba(0,0,0,0.75),0_0_24px_rgba(124,58,237,0.22)] h-full flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-violet-500/20 pb-2">
          <div className="flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-violet-300" />
            <span className="font-mono text-[9px] font-semibold text-violet-100">
              HMS · MERN Portal
            </span>
          </div>
          <span className="rounded-md bg-violet-500/20 border border-violet-400/30 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-violet-200">
            Full-Stack
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2 flex-1 pt-2">
          <div className="col-span-3 space-y-1.5 border-r border-violet-500/20 pr-2">
            <div className="h-2.5 rounded bg-violet-500/45 w-full" />
            <div className="h-2 rounded bg-violet-500/15 w-4/5" />
            <div className="h-2 rounded bg-violet-500/15 w-full" />
            <div className="h-2 rounded bg-violet-500/15 w-3/4" />
            <div className="h-2 rounded bg-violet-500/15 w-5/6" />
          </div>
          <div className="col-span-9 flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-[#160d26] border border-violet-500/20 p-2">
                <div className="font-mono text-[8px] text-violet-300/65">Stack</div>
                <div className="text-[10px] font-bold text-violet-50">React + Node</div>
              </div>
              <div className="rounded-lg bg-[#160d26] border border-violet-500/20 p-2">
                <div className="font-mono text-[8px] text-violet-300/65">Database</div>
                <div className="text-[10px] font-bold text-violet-50">MongoDB</div>
              </div>
            </div>
            <div className="rounded-lg border border-violet-500/25 bg-[#090510] p-2 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] text-violet-200">
                  REST API Endpoints
                </span>
                <Activity className="w-3 h-3 text-violet-400" />
              </div>
              <div className="h-1.5 w-full rounded-full bg-violet-950 overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-violet-700 to-violet-300" />
              </div>
              <div className="h-1.5 w-3/4 rounded-full bg-violet-950 overflow-hidden">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-violet-800 to-violet-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
