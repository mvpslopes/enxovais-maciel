import { ArrowRight } from 'lucide-react';

const products = [
  {
    image: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600',
    name: 'Guarda-Roupa Planejado',
    description: 'Soluções completas para organizar seu vestuário com elegância',
  },
  {
    image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
    name: 'Cozinha Planejada',
    description: 'Design funcional que otimiza seu espaço culinário',
  },
  {
    image: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=600',
    name: 'Estantes e Racks',
    description: 'Organização e estilo para sua sala de estar',
  },
  {
    image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=600',
    name: 'Home Office',
    description: 'Ambiente produtivo e confortável para trabalhar',
  },
  {
    image: 'https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&cs=tinysrgb&w=600',
    name: 'Closets Personalizados',
    description: 'Seu espaço de sonhos para roupas e acessórios',
  },
  {
    image: 'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg?auto=compress&cs=tinysrgb&w=600',
    name: 'Quartos Planejados',
    description: 'Conforto e funcionalidade em um único ambiente',
  },
];

export default function Products() {
  return (
    <section id="produtos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#0F3C34] mb-4">
            Produtos em Destaque
          </h2>
          <div className="w-20 h-1 bg-[#C18B5E] mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Soluções completas em móveis planejados para todos os ambientes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#0F3C34] mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-[#0F3C34] text-white rounded-lg font-medium hover:bg-[#0A2B26] transition-all transform hover:scale-105">
            Ver todos os produtos
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
