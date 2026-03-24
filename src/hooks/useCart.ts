import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { ItemCarrinho, Produto } from '../types';

const CART_KEY = 'cafemenu_carrinho';

export function useCart() {
  const [itens, setItens] = useLocalStorage<ItemCarrinho[]>(CART_KEY, []);

  const adicionarItem = useCallback((produto: Produto, quantidade: number, observacao: string) => {
    setItens(prev => {
      const existente = prev.find(item => item.produtoId === produto.id);
      if (existente) {
        return prev.map(item =>
          item.produtoId === produto.id
            ? { ...item, quantidade: Math.min(item.quantidade + quantidade, 20) }
            : item
        );
      }
      return [...prev, {
        produtoId: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        quantidade,
        observacao,
      }];
    });
  }, [setItens]);

  const atualizarQuantidade = useCallback((produtoId: string, quantidade: number) => {
    if (quantidade < 1) return;
    if (quantidade > 20) return;
    setItens(prev =>
      prev.map(item =>
        item.produtoId === produtoId ? { ...item, quantidade } : item
      )
    );
  }, [setItens]);

  const removerItem = useCallback((produtoId: string) => {
    setItens(prev => prev.filter(item => item.produtoId !== produtoId));
  }, [setItens]);

  const limparCarrinho = useCallback(() => {
    setItens([]);
  }, [setItens]);

  const totalItens = itens.reduce((acc, item) => acc + item.quantidade, 0);
  const totalPreco = itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

  return { itens, adicionarItem, atualizarQuantidade, removerItem, limparCarrinho, totalItens, totalPreco };
}
