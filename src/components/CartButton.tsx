import { useNavigate } from 'react-router-dom';

interface Props {
  totalItens: number;
}

export function CartButton({ totalItens }: Props) {
  const navigate = useNavigate();

  if (totalItens === 0) return null;

  return (
    <button
      onClick={() => navigate('/carrinho')}
      className="fixed bottom-6 right-6 z-40 gold-gradient w-16 h-16 rounded-full shadow-[0_8px_24px_rgba(212,168,83,0.4)] flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
    >
      <span className="text-2xl">🛒</span>
      <span className="absolute -top-1 -right-1 w-6 h-6 bg-error rounded-full flex items-center justify-center text-xs font-bold text-white">
        {totalItens}
      </span>
    </button>
  );
}
