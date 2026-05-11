'use client';

const metrics = [
  { label: 'VISITAS', value: '+38%', tone: 'text-cyan-300' },
  { label: 'PEDIDOS', value: '24h', tone: 'text-emerald-300' },
  { label: 'WHATSAPP', value: 'ON', tone: 'text-green-300' },
];

const flow = ['Visitante', 'Serviço', 'WhatsApp', 'Orçamento'];

export default function DigitalCommandPanel() {
  return (
    <div className="pointer-events-none mx-auto mt-14 hidden max-w-5xl text-left md:block">
      <div className="relative overflow-hidden border border-cyan-400/20 bg-slate-950/80 shadow-2xl shadow-cyan-950/30 backdrop-blur">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(34,211,238,0.08),transparent)]" />
        <div className="relative border-b border-white/10 px-5 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
              ISLA_CONVERSION_PANEL
            </div>
          </div>
        </div>

        <div className="relative grid grid-cols-1 gap-0 lg:grid-cols-[1fr_0.8fr]">
          <div className="border-b border-white/10 p-5 lg:border-b-0 lg:border-r">
            <div className="mb-5 grid grid-cols-3 gap-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="border border-white/10 bg-white/[0.04] p-4">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">{metric.label}</p>
                  <p className={`text-2xl font-black ${metric.tone}`}>{metric.value}</p>
                </div>
              ))}
            </div>

            <div className="border border-white/10 bg-black/20 p-4">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300">Fluxo de contacto</p>
                <span className="rounded-full bg-green-400/10 px-3 py-1 font-mono text-[10px] font-bold text-green-300">LIVE</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {flow.map((item, index) => (
                  <div key={item} className="relative border border-cyan-400/20 bg-cyan-400/[0.05] p-3 text-center">
                    <div className="mb-2 font-mono text-[10px] text-slate-500">0{index + 1}</div>
                    <div className="text-sm font-bold text-white">{item}</div>
                    {index < flow.length - 1 && (
                      <div className="absolute right-[-10px] top-1/2 z-10 h-px w-5 bg-cyan-300/60" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300">Pedido recebido</p>
              <span className="font-mono text-[10px] text-slate-500">00:02s</span>
            </div>
            <div className="space-y-3">
              <div className="border border-white/10 bg-white/[0.04] p-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-slate-500">Cliente</p>
                <p className="text-sm font-semibold text-white">Preciso de um site com WhatsApp e reservas.</p>
              </div>
              <div className="border border-cyan-400/20 bg-cyan-400/[0.06] p-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">Ação sugerida</p>
                <p className="text-sm leading-6 text-slate-200">Responder com proposta simples, prazo, exemplos e próximo passo.</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-white/10 bg-white/[0.04] p-3">
                  <p className="font-mono text-[10px] text-slate-500">CANAL</p>
                  <p className="font-bold text-white">WhatsApp</p>
                </div>
                <div className="border border-white/10 bg-white/[0.04] p-3">
                  <p className="font-mono text-[10px] text-slate-500">STATUS</p>
                  <p className="font-bold text-green-300">Quente</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
