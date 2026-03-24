import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useOrders } from '../hooks/useOrders';
import type { Pedido } from '../types';

export function Cart() {
  const navigate = useNavigate();
  const { itens, atualizarQuantidade, removerItem, limparCarrinho, totalPreco } = useCart();
  const { criarPedido } = useOrders();
  const [mesa, setMesa] = useState('');
  const [pedidoEnviado, setPedidoEnviado] = useState<Pedido | null>(null);

  const mesaValida = mesa !== '' && Number(mesa) >= 1 && Number(mesa) <= 99;
  const podeEnviar = itens.length > 0 && mesaValida;

  const handleEnviar = () => {
    if (!podeEnviar) return;
    const pedido = criarPedido(itens, Number(mesa));
    limparCarrinho();
    setPedidoEnviado(pedido);
  };

  if (pedidoEnviado) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full gold-gradient flex items-center justify-center mb-6">
          <span className="text-4xl">✓</span>
        </div>
        <h1 className="font-headline text-3xl font-bold text-on-surface">Pedido Enviado!</h1>
        <p className="font-body text-outline mt-3">
          Seu pedido <span className="text-primary-container font-bold">#{String(pedidoEnviado.numero).padStart(3, '0')}</span> foi recebido pela cozinha.
        </p>
        <p className="font-body text-outline mt-1">Mesa {pedidoEnviado.mesa}</p>
        <button
          onClick={() => navigate('/')}
          className="mt-8 gold-gradient px-8 h-12 rounded-xl font-body font-bold text-[#1A120B] hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          Voltar ao Menu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32 relative">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-md px-4 py-4 flex items-center gap-4">
        <button
          onClick={() => navigate('/')}
          className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
        >
          ←
        </button>
        <h1 className="font-headline text-xl font-bold text-on-surface">Seu Pedido</h1>
      </header>

      {itens.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 pt-20 text-center">
          <span className="text-6xl mb-4 opacity-30">🛒</span>
          <p className="font-body text-outline">Seu carrinho está vazio</p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 text-primary-container font-body font-medium hover:underline"
          >
            Ver cardápio
          </button>
        </div>
      ) : (
        <main className="px-4">
          {/* Cart Items */}
          <section className="space-y-4">
            {itens.map(item => (
              <div key={item.produtoId} className="bg-surface-container rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-lg flex-shrink-0">
                    ☕
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-headline font-semibold text-on-surface">{item.nome}</h3>
                    {item.observacao && (
                      <p className="font-body text-xs text-outline italic mt-0.5">{item.observacao}</p>
                    )}
                  </div>
                  <span className="font-body font-semibold text-primary-container whitespace-nowrap">
                    R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3 pl-15">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => atualizarQuantidade(item.produtoId, item.quantidade - 1)}
                      disabled={item.quantidade <= 1}
                      className="w-7 h-7 rounded-full border border-primary-container/50 flex items-center justify-center text-primary-container disabled:opacity-30 hover:bg-primary-container/10 transition-colors"
                    >
                      −
                    </button>
                    <span className="font-body font-medium text-on-surface w-5 text-center">{item.quantidade}</span>
                    <button
                      onClick={() => atualizarQuantidade(item.produtoId, item.quantidade + 1)}
                      disabled={item.quantidade >= 20}
                      className="w-7 h-7 rounded-full border border-primary-container/50 flex items-center justify-center text-primary-container disabled:opacity-30 hover:bg-primary-container/10 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removerItem(item.produtoId)}
                    className="text-outline/60 hover:text-error transition-colors text-sm"
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))}
          </section>

          {/* Divider */}
          <div className="my-5 h-px bg-primary-container/15" />

          {/* Summary */}
          <section className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-body text-sm text-outline">Subtotal</span>
              <span className="font-body font-medium text-sm text-on-surface/80">
                R$ {totalPreco.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <div className="flex justify-between items-end">
              <span className="font-body font-semibold text-lg text-on-surface">Total</span>
              <span className="font-headline font-bold text-[22px] text-primary-container leading-none">
                R$ {totalPreco.toFixed(2).replace('.', ',')}
              </span>
            </div>
          </section>

          {/* Table Number */}
          <section className="mt-6">
            <label className="block font-body font-medium text-xs text-outline mb-2 ml-1" htmlFor="table-number">
              Numero da Mesa
            </label>
            <div className="relative">
              <input
                id="table-number"
                type="number"
                min={1}
                max={99}
                value={mesa}
                onChange={e => {
                  const v = e.target.value;
                  if (v === '' || (Number(v) >= 0 && Number(v) <= 99)) setMesa(v);
                }}
                placeholder="1-99"
                className="w-full h-[52px] bg-surface-container-low border-[1.5px] border-primary-container/50 rounded-xl px-4 font-headline font-medium text-xl text-on-surface focus:ring-1 focus:ring-primary-container focus:outline-none transition-all placeholder-outline/40"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-container/60 text-xl">
                🍴
              </div>
            </div>
          </section>
        </main>
      )}

      {/* Submit Button */}
      {itens.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background via-background/95 to-transparent pt-10">
          <button
            onClick={handleEnviar}
            disabled={!podeEnviar}
            className="gold-gradient w-full h-14 rounded-[14px] shadow-[0_4px_16px_rgba(212,168,83,0.35)] active:scale-[0.98] transition-all flex items-center justify-center font-body font-bold text-[#1A120B] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Enviar Pedido
          </button>
          <div className="h-4" />
        </div>
      )}
    </div>
  );
}
