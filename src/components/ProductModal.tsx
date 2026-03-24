import { useState } from 'react';
import type { Produto } from '../types';

interface Props {
  produto: Produto;
  onClose: () => void;
  onAdd: (produto: Produto, quantidade: number, observacao: string) => void;
}

export function ProductModal({ produto, onClose, onAdd }: Props) {
  const [quantidade, setQuantidade] = useState(1);
  const [observacao, setObservacao] = useState('');

  const handleAdd = () => {
    onAdd(produto, quantidade, observacao);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-surface-container-high rounded-t-3xl sm:rounded-3xl p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] max-h-[85vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-outline hover:text-on-surface transition-colors"
        >
          ✕
        </button>

        <div className="w-full aspect-video rounded-xl overflow-hidden mb-4">
          <img src={produto.imagem} alt={produto.nome} className="w-full h-full object-cover" />
        </div>

        <h2 className="font-headline text-2xl font-bold text-on-surface">{produto.nome}</h2>
        <p className="font-body text-sm text-outline mt-2 leading-relaxed">{produto.descricao}</p>
        <p className="font-headline text-xl font-bold text-primary-container mt-3">
          R$ {produto.preco.toFixed(2).replace('.', ',')}
        </p>

        <div className="mt-6">
          <label className="block font-body text-xs text-outline mb-2 uppercase tracking-widest">
            Quantidade
          </label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantidade(q => Math.max(1, q - 1))}
              className="w-10 h-10 rounded-full border border-primary-container/50 flex items-center justify-center text-primary-container text-lg hover:bg-primary-container/10 transition-colors"
            >
              −
            </button>
            <span className="font-headline text-xl font-bold text-on-surface w-8 text-center">
              {quantidade}
            </span>
            <button
              onClick={() => setQuantidade(q => Math.min(20, q + 1))}
              className="w-10 h-10 rounded-full border border-primary-container/50 flex items-center justify-center text-primary-container text-lg hover:bg-primary-container/10 transition-colors"
            >
              +
            </button>
          </div>
        </div>

        <div className="mt-5">
          <label className="block font-body text-xs text-outline mb-2 uppercase tracking-widest">
            Observação
          </label>
          <input
            type="text"
            value={observacao}
            onChange={e => setObservacao(e.target.value)}
            placeholder="Ex: sem açúcar, extra quente..."
            className="w-full bg-transparent border-b border-outline focus:border-primary text-on-surface placeholder-outline/50 py-2 font-body text-sm outline-none transition-colors"
          />
        </div>

        <button
          onClick={handleAdd}
          className="gold-gradient w-full h-14 rounded-[14px] mt-6 shadow-[0_4px_16px_rgba(212,168,83,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all font-body font-bold text-[#1A120B]"
        >
          Adicionar ao pedido — R$ {(produto.preco * quantidade).toFixed(2).replace('.', ',')}
        </button>
      </div>
    </div>
  );
}
