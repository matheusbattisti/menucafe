import { categorias } from '../data/products';

interface Props {
  activeCategory: string;
  onSelect: (cat: string) => void;
}

export function CategoryBar({ activeCategory, onSelect }: Props) {
  return (
    <nav className="sticky top-0 z-30 bg-background/95 backdrop-blur-md py-3 px-4">
      <div className="flex gap-2 overflow-x-auto hide-scrollbar">
        {categorias.map(cat => (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat
                ? 'bg-secondary-container text-on-secondary-container'
                : 'border border-primary/40 text-outline hover:text-primary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </nav>
  );
}
