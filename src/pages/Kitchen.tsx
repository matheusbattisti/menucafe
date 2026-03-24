import { useState, useEffect } from 'react';
import { useOrders } from '../hooks/useOrders';
import type { Pedido } from '../types';

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function OrderCard({ pedido, onAvancar }: { pedido: Pedido; onAvancar?: () => void }) {
  const borderColor =
    pedido.status === 'novo' ? 'border-[#E74C3C]' :
    pedido.status === 'preparando' ? 'border-[#F39C12]' : 'border-[#27AE60]';

  const btnColor =
    pedido.status === 'novo'
      ? 'border-[#F39C12] text-[#F39C12] hover:bg-[#F39C12]/10'
      : pedido.status === 'preparando'
        ? 'border-[#27AE60] text-[#27AE60] hover:bg-[#27AE60]/10'
        : '';

  const btnLabel =
    pedido.status === 'novo' ? 'Preparar' :
    pedido.status === 'preparando' ? 'Pronto' : 'Concluído';

  return (
    <article className={`bg-background border-l-4 ${borderColor} rounded-xl p-4 mb-3 shadow-lg`}>
      <div className="flex justify-between items-start mb-1">
        <h4 className="font-headline font-semibold text-base text-on-surface">
          Pedido #{String(pedido.numero).padStart(3, '0')}
        </h4>
        <span className="bg-primary-container/20 text-primary-container font-semibold text-xs px-2.5 py-1 rounded-full">
          Mesa {pedido.mesa}
        </span>
      </div>
      <time className="text-xs text-outline">{formatTime(pedido.criadoEm)}</time>
      <hr className="my-3 border-outline-variant/30" />
      <ul className="space-y-1.5 mb-4">
        {pedido.itens.map((item, i) => (
          <li key={i}>
            <p className="text-[13px] font-medium text-on-surface">
              {item.quantidade}x {item.nome}
            </p>
            {item.observacao && (
              <p className="text-[11px] italic text-outline">{item.observacao}</p>
            )}
          </li>
        ))}
      </ul>
      {pedido.status !== 'pronto' && onAvancar && (
        <button
          onClick={onAvancar}
          className={`w-full h-9 rounded-lg border-2 ${btnColor} font-semibold text-[13px] flex items-center justify-center transition-colors`}
        >
          {btnLabel}
        </button>
      )}
      {pedido.status === 'pronto' && (
        <div className="text-center text-[#27AE60] text-[13px] font-semibold flex items-center justify-center gap-1">
          ✓ Concluído
        </div>
      )}
    </article>
  );
}

export function Kitchen() {
  const { novos, preparando, prontos, avancarStatus, limparProntos } = useOrders();
  const [clock, setClock] = useState(new Date());
  const [showConfirmLimpar, setShowConfirmLimpar] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLimparProntos = () => {
    limparProntos();
    setShowConfirmLimpar(false);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 bg-surface-container-lowest flex-col fixed inset-y-0 left-0 z-20">
        <div className="p-6">
          <h1 className="font-headline text-xl font-bold text-primary-container">Cafe Aroma</h1>
          <p className="text-[10px] uppercase tracking-widest text-outline mt-1">Kitchen Command</p>
        </div>
        <nav className="flex-1">
          <a className="bg-surface-container-high text-primary border-r-4 border-primary py-4 px-6 flex items-center gap-3" href="#">
            <span>📊</span>
            <span className="font-medium">Dashboard</span>
          </a>
          <a className="text-outline py-4 px-6 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" href="#">
            <span>⏳</span>
            <span className="font-medium">Active Orders</span>
          </a>
          <a className="text-outline py-4 px-6 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" href="#">
            <span>📦</span>
            <span className="font-medium">Inventory</span>
          </a>
          <a className="text-outline py-4 px-6 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" href="#">
            <span>👥</span>
            <span className="font-medium">Staff</span>
          </a>
        </nav>
      </aside>

      {/* Top bar */}
      <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-[#2C1A0E] flex items-center justify-between px-8 border-b border-outline-variant/10 z-10">
        <div className="flex items-center gap-3">
          <h2 className="font-headline font-semibold text-on-surface lg:hidden">Cafe Aroma</h2>
          <span className="text-xs uppercase tracking-widest text-outline hidden lg:inline">Painel da Cozinha</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-body text-sm text-on-surface tabular-nums">
            {clock.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
          </span>
          <div className="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center text-primary-container text-sm">
            👨‍🍳
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-8 px-4 lg:pl-72 lg:pr-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
          {/* Novos */}
          <section className="flex flex-col min-h-0">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-bold text-base text-[#E74C3C]">Novos</h3>
                <span className="w-[22px] h-[22px] rounded-full bg-[#E74C3C] text-white flex items-center justify-center text-xs font-bold">
                  {novos.length}
                </span>
              </div>
              <div className="h-[2px] w-full bg-[#E74C3C]" />
            </div>
            <div className="flex-1 bg-[#2C1A0E]/50 border border-outline-variant/20 rounded-2xl p-4 overflow-y-auto hide-scrollbar">
              {novos.map(p => (
                <OrderCard key={p.id} pedido={p} onAvancar={() => avancarStatus(p.id)} />
              ))}
              {novos.length === 0 && (
                <p className="text-center text-outline text-sm py-8">Nenhum pedido novo</p>
              )}
            </div>
          </section>

          {/* Preparando */}
          <section className="flex flex-col min-h-0">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-bold text-base text-[#F39C12]">Preparando</h3>
                <span className="w-[22px] h-[22px] rounded-full bg-[#F39C12] text-white flex items-center justify-center text-xs font-bold">
                  {preparando.length}
                </span>
              </div>
              <div className="h-[2px] w-full bg-[#F39C12]" />
            </div>
            <div className="flex-1 bg-[#2C1A0E]/50 border border-outline-variant/20 rounded-2xl p-4 overflow-y-auto hide-scrollbar">
              {preparando.map(p => (
                <OrderCard key={p.id} pedido={p} onAvancar={() => avancarStatus(p.id)} />
              ))}
              {preparando.length === 0 && (
                <p className="text-center text-outline text-sm py-8">Nenhum pedido em preparo</p>
              )}
            </div>
          </section>

          {/* Prontos */}
          <section className="flex flex-col min-h-0">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-base text-[#27AE60]">Prontos</h3>
                  <span className="w-[22px] h-[22px] rounded-full bg-[#27AE60] text-white flex items-center justify-center text-xs font-bold">
                    {prontos.length}
                  </span>
                </div>
                {prontos.length > 0 && (
                  <button
                    onClick={() => setShowConfirmLimpar(true)}
                    className="text-xs text-[#27AE60] hover:underline font-medium"
                  >
                    Limpar prontos
                  </button>
                )}
              </div>
              <div className="h-[2px] w-full bg-[#27AE60]" />
            </div>
            <div className="flex-1 bg-[#2C1A0E]/50 border border-outline-variant/20 rounded-2xl p-4 overflow-y-auto hide-scrollbar">
              {prontos.map(p => (
                <OrderCard key={p.id} pedido={p} />
              ))}
              {prontos.length === 0 && (
                <p className="text-center text-outline text-sm py-8">Nenhum pedido pronto</p>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Confirm Dialog */}
      {showConfirmLimpar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowConfirmLimpar(false)} />
          <div className="relative bg-surface-container-high rounded-2xl p-6 max-w-sm w-full mx-4 shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
            <h3 className="font-headline text-lg font-bold text-on-surface">Limpar pedidos prontos?</h3>
            <p className="font-body text-sm text-outline mt-2">
              Esta ação removerá todos os {prontos.length} pedidos prontos da lista.
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowConfirmLimpar(false)}
                className="flex-1 h-10 rounded-lg border border-primary/30 text-primary font-medium text-sm hover:bg-primary/5 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleLimparProntos}
                className="flex-1 h-10 rounded-lg bg-[#27AE60] text-white font-medium text-sm hover:bg-[#27AE60]/90 transition-colors"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
