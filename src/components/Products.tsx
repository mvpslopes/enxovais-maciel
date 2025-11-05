import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ShoppingCart, Trash2, Minus, Plus, ArrowUpRight } from 'lucide-react';

type CatalogCategory = 'Enxovais' | 'Móveis convencionais' | 'Planejados';

type ProductItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number; // em centavos
  category: CatalogCategory;
};

type CartItem = {
  productId: string;
  quantity: number;
};

const formatBRL = (cents: number) =>
  cents.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });

const WHATSAPP_NUMBER = '5531971381729';
const CART_KEY = 'enxovais_maciel_cart_v1';

const catalog: ProductItem[] = [
  {
    id: 'ent-01',
    name: 'Cabeceira Enxovais Minimal',
    description: 'Design minimalista com acabamento premium.',
    image: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600',
    price: 89900,
    category: 'Enxovais',
  },
  {
    id: 'ent-02',
    name: 'Mesa Lateral Enxovais',
    description: 'Compacta, elegante e funcional.',
    image: 'https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&cs=tinysrgb&w=600',
    price: 34900,
    category: 'Enxovais',
  },
  {
    id: 'conv-01',
    name: 'Rack Convencional 1,50m',
    description: 'Espaço para TV e nichos decorativos.',
    image: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=600',
    price: 129900,
    category: 'Móveis convencionais',
  },
  {
    id: 'conv-02',
    name: 'Guarda-Roupa 6 portas',
    description: 'Amplo espaço interno, acabamento resistente.',
    image: 'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg?auto=compress&cs=tinysrgb&w=600',
    price: 189900,
    category: 'Móveis convencionais',
  },
  {
    id: 'plan-01',
    name: 'Cozinha Planejada Compacta',
    description: 'Otimização total do espaço com alto padrão.',
    image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
    price: 499900,
    category: 'Planejados',
  },
  {
    id: 'plan-02',
    name: 'Home Office Planejado',
    description: 'Conforto, produtividade e organização.',
    image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=600',
    price: 329900,
    category: 'Planejados',
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('Planejados');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) setCart(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const products = useMemo(
    () => catalog.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const getProduct = (id: string) => catalog.find((p) => p.id === id)!;

  const addToCart = (productId: string) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + 1 };
        return copy;
      }
      return [...prev, { productId, quantity: 1 }];
    });
    const p = getProduct(productId);
    setToast(`${p.name} adicionado ao carrinho`);
    setTimeout(() => setToast(null), 1800);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const increaseQty = (productId: string) => {
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i))
    );
  };

  const decreaseQty = (productId: string) => {
    setCart((prev) =>
      prev
        .map((i) => (i.productId === productId ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = useMemo(
    () => cart.reduce((sum, i) => sum + getProduct(i.productId).price * i.quantity, 0),
    [cart]
  );
  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);

  const buildWhatsAppMessageForSingle = (productId: string) => {
    const p = getProduct(productId);
    const lines = [
      'Olá! Vim pelo site da Enxovais Maciel e gostaria de comprar este produto:',
      `• Produto: ${p.name}`,
      `• Categoria: ${p.category}`,
      `• Preço: ${formatBRL(p.price)}`,
      `• Descrição: ${p.description}`,
      `• Imagem: ${p.image}`,
    ];
    return encodeURIComponent(lines.join('\n'));
  };

  const buildWhatsAppUrl = (encodedText: string) => {
    // api.whatsapp.com é mais compatível no desktop do que wa.me
    return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedText}`;
  };

  const buyNow = (productId: string) => {
    const text = buildWhatsAppMessageForSingle(productId);
    const url = buildWhatsAppUrl(text);
    window.open(url, '_blank');
  };

  const checkoutCart = () => {
    if (cart.length === 0) return;
    const lines: string[] = [
      'Olá! Vim pelo site da Enxovais Maciel e gostaria de concluir a compra destes itens:',
      '',
      ...cart.map((i, idx) => {
        const p = getProduct(i.productId);
        return `${idx + 1}. ${p.name} — ${formatBRL(p.price)} × ${i.quantity} = ${formatBRL(
          p.price * i.quantity
        )}`;
      }),
      '',
      `Total: ${formatBRL(cartTotal)}`,
    ];
    const url = buildWhatsAppUrl(encodeURIComponent(lines.join('\n')));
    window.open(url, '_blank');
  };

  const CategoryTab = ({ label }: { label: CatalogCategory }) => (
    <button
      onClick={() => setActiveCategory(label)}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
        activeCategory === label
          ? 'bg-[#0F3C34] text-white'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      {label}
    </button>
  );

  return (
    <section id="produtos" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#0F3C34] mb-4">
            Catálogo de Produtos
          </h2>
          <div className="w-20 h-1 bg-[#C18B5E] mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Selecione a categoria, adicione itens ao carrinho ou compre direto pelo WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <CategoryTab label="Enxovais" />
          <CategoryTab label="Móveis convencionais" />
          <CategoryTab label="Planejados" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col gap-3">
                <h3 className="text-xl font-semibold text-[#0F3C34]">{product.name}</h3>
                <p className="text-gray-600 text-sm">{product.description}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-lg font-semibold text-[#0F3C34]">
                    {formatBRL(product.price)}
                  </span>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => buyNow(product.id)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#0F3C34] text-white rounded-lg font-medium hover:bg-[#0A2B26] transition-all"
                    title="Comprar via WhatsApp"
                  >
                    Comprar
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => addToCart(product.id)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-300 text-[#0F3C34] rounded-lg font-medium hover:bg-gray-100 transition-all"
                    title="Adicionar ao carrinho"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Adicionar ao carrinho
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#0F3C34] text-white rounded-lg font-medium hover:bg-[#0A2B26] transition-all"
          >
            Abrir carrinho{cartCount > 0 ? ` (${cartCount})` : ''}
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      {isCartOpen && (
        <div className="fixed inset-0 z-[60] flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsCartOpen(false)}></div>
          <aside className="relative ml-auto h-full w-full max-w-md bg-white shadow-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-[#0F3C34]">Seu carrinho</h3>
              <button
                onClick={clearCart}
                className="text-red-600 hover:text-red-700 inline-flex items-center gap-2 text-sm"
                title="Limpar carrinho"
              >
                <Trash2 className="w-4 h-4" />
                Limpar
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-2">
              {cart.length === 0 ? (
                <p className="text-gray-500">Seu carrinho está vazio.</p>
              ) : (
                <ul className="space-y-4">
                  {cart.map((item) => {
                    const p = getProduct(item.productId);
                    return (
                      <li key={item.productId} className="flex gap-3 items-start">
                        <img src={p.image} alt={p.name} className="w-20 h-20 object-cover rounded" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-[#0F3C34] truncate">{p.name}</h4>
                            <button
                              onClick={() => removeFromCart(item.productId)}
                              className="text-gray-400 hover:text-red-600"
                              title="Remover"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-sm text-gray-500 truncate">{p.description}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => decreaseQty(item.productId)}
                                className="p-1 rounded border border-gray-300 text-gray-700 hover:bg-gray-100"
                                title="Diminuir"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="min-w-[2ch] text-center">{item.quantity}</span>
                              <button
                                onClick={() => increaseQty(item.productId)}
                                className="p-1 rounded border border-gray-300 text-gray-700 hover:bg-gray-100"
                                title="Aumentar"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                            <span className="font-medium text-[#0F3C34]">
                              {formatBRL(p.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="pt-4 border-t mt-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600">Total</span>
                <span className="text-lg font-semibold text-[#0F3C34]">{formatBRL(cartTotal)}</span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 text-[#0F3C34] hover:bg-gray-100 transition-colors"
                >
                  Continuar comprando
                </button>
                <button
                  onClick={checkoutCart}
                  disabled={cart.length === 0}
                  className="flex-1 px-4 py-3 rounded-lg bg-[#0F3C34] text-white font-medium hover:bg-[#0A2B26] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                >
                  Finalizar no WhatsApp
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] bg-[#0F3C34] text-white px-4 py-2 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </section>
  );
}
