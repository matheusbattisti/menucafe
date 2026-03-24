import { useState, useRef, useEffect } from 'react';
import { CategoryBar } from '../components/CategoryBar';
import { ProductCard } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';
import { CartButton } from '../components/CartButton';
import { useCart } from '../hooks/useCart';
import { produtosIniciais, categorias } from '../data/products';
import type { Produto } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

const PRODUTOS_KEY = 'cafemenu_produtos';

const categoryIcons: Record<string, string> = {
  'Cafés': '☕',
  'Doces': '🍰',
  'Salgados': '🥐',
  'Bebidas Geladas': '🧊',
};

export function Menu() {
  const [produtos] = useLocalStorage<Produto[]>(PRODUTOS_KEY, produtosIniciais);
  const [activeCategory, setActiveCategory] = useState(categorias[0]);
  const [selectedProduct, setSelectedProduct] = useState<Produto | null>(null);
  const { adicionarItem, totalItens } = useCart();
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Seed products on first load
  useEffect(() => {
    if (!localStorage.getItem(PRODUTOS_KEY)) {
      localStorage.setItem(PRODUTOS_KEY, JSON.stringify(produtosIniciais));
    }
  }, []);

  const handleCategorySelect = (cat: string) => {
    setActiveCategory(cat);
    sectionRefs.current[cat]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const produtosDisponiveis = produtos.filter(p => p.disponivel);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="px-4 pt-6 pb-2">
        <h1 className="font-headline text-2xl font-bold text-primary-container">Cafe Aroma</h1>
        <p className="font-body text-xs text-outline mt-1 uppercase tracking-widest">Cardápio Digital</p>
      </header>

      {/* Category Bar */}
      <CategoryBar activeCategory={activeCategory} onSelect={handleCategorySelect} />

      {/* Product Sections */}
      <main className="px-4 mt-2">
        {categorias.map(cat => {
          const produtosCat = produtosDisponiveis.filter(p => p.categoria === cat);
          if (produtosCat.length === 0) return null;
          return (
            <section
              key={cat}
              ref={el => { sectionRefs.current[cat] = el; }}
              className="mb-8 scroll-mt-20"
            >
              <div className="flex items-center gap-2 mb-4 mt-2">
                <span className="text-xl">{categoryIcons[cat] || '☕'}</span>
                <h2 className="font-headline font-semibold text-xl text-primary-container">{cat}</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {produtosCat.map(produto => (
                  <ProductCard
                    key={produto.id}
                    produto={produto}
                    onClick={() => setSelectedProduct(produto)}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </main>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          produto={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAdd={adicionarItem}
        />
      )}

      {/* Cart FAB */}
      <CartButton totalItens={totalItens} />
    </div>
  );
}
