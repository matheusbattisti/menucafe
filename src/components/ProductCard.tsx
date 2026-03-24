import type { Produto } from '../types';

interface Props {
  produto: Produto;
  onClick: () => void;
}

export function ProductCard({ produto, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="bg-surface-container-low rounded-xl overflow-hidden shadow-xl shadow-black/30 text-left group transition-transform hover:scale-[1.02]"
    >
      <div className="aspect-square relative overflow-hidden">
        <img
          src={produto.imagem}
          alt={produto.nome}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      <div className="p-3">
        <h3 className="font-headline text-sm font-semibold text-on-surface truncate">
          {produto.nome}
        </h3>
        <p className="font-body text-xs text-outline mt-1 line-clamp-2">
          {produto.descricao}
        </p>
        <p className="font-headline font-bold text-sm text-primary-container mt-2">
          R$ {produto.preco.toFixed(2).replace('.', ',')}
        </p>
      </div>
    </button>
  );
}
