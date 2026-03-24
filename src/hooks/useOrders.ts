import { useCallback, useEffect, useRef } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Pedido, ItemCarrinho, Config } from '../types';

const ORDERS_KEY = 'cafemenu_pedidos';
const CONFIG_KEY = 'cafemenu_config';

const configInicial: Config = {
  nomeEstabelecimento: 'Cafe Aroma',
  proximoNumeroPedido: 1,
};

export function useOrders() {
  const [pedidos, setPedidos] = useLocalStorage<Pedido[]>(ORDERS_KEY, []);
  const [config, setConfig] = useLocalStorage<Config>(CONFIG_KEY, configInicial);
  const prevCountRef = useRef(pedidos.filter(p => p.status === 'novo').length);

  const criarPedido = useCallback((itens: ItemCarrinho[], mesa: number): Pedido => {
    const now = new Date().toISOString();
    const novoPedido: Pedido = {
      id: crypto.randomUUID(),
      numero: config.proximoNumeroPedido,
      mesa,
      itens,
      total: itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0),
      status: 'novo',
      criadoEm: now,
      atualizadoEm: now,
    };
    setPedidos(prev => [...prev, novoPedido]);
    setConfig(prev => ({ ...prev, proximoNumeroPedido: prev.proximoNumeroPedido + 1 }));
    return novoPedido;
  }, [config.proximoNumeroPedido, setPedidos, setConfig]);

  const avancarStatus = useCallback((pedidoId: string) => {
    setPedidos(prev =>
      prev.map(p => {
        if (p.id !== pedidoId) return p;
        const novoStatus = p.status === 'novo' ? 'preparando' : p.status === 'preparando' ? 'pronto' : p.status;
        return { ...p, status: novoStatus, atualizadoEm: new Date().toISOString() };
      })
    );
  }, [setPedidos]);

  const limparProntos = useCallback(() => {
    setPedidos(prev => prev.filter(p => p.status !== 'pronto'));
  }, [setPedidos]);

  // Sound alert for new orders
  useEffect(() => {
    const novosCount = pedidos.filter(p => p.status === 'novo').length;
    if (novosCount > prevCountRef.current) {
      try {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 800;
        gain.gain.value = 0.3;
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
        setTimeout(() => {
          const osc2 = ctx.createOscillator();
          const gain2 = ctx.createGain();
          osc2.connect(gain2);
          gain2.connect(ctx.destination);
          osc2.frequency.value = 1000;
          gain2.gain.value = 0.3;
          osc2.start();
          osc2.stop(ctx.currentTime + 0.2);
        }, 250);
      } catch { /* Audio not available */ }
    }
    prevCountRef.current = novosCount;
  }, [pedidos]);

  const novos = pedidos.filter(p => p.status === 'novo').sort((a, b) => a.criadoEm.localeCompare(b.criadoEm));
  const preparando = pedidos.filter(p => p.status === 'preparando').sort((a, b) => a.criadoEm.localeCompare(b.criadoEm));
  const prontos = pedidos.filter(p => p.status === 'pronto').sort((a, b) => a.criadoEm.localeCompare(b.criadoEm));

  return { pedidos, novos, preparando, prontos, criarPedido, avancarStatus, limparProntos, config };
}
