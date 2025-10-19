import { Sofa, Home, Wrench, Truck } from 'lucide-react';

const services = [
  {
    icon: Sofa,
    title: 'Móveis Planejados',
    description: 'Projetos personalizados que otimizam cada centímetro do seu espaço com design exclusivo.',
  },
  {
    icon: Home,
    title: 'Móveis Sob Medida',
    description: 'Soluções customizadas que se adaptam perfeitamente às suas necessidades e estilo.',
  },
  {
    icon: Wrench,
    title: 'Montagem Profissional',
    description: 'Equipe experiente e qualificada para garantir a perfeita instalação dos seus móveis.',
  },
  {
    icon: Truck,
    title: 'Entrega Rápida',
    description: 'Logística eficiente para levar seus móveis com segurança e agilidade até você.',
  },
];

export default function Services() {
  return (
    <section id="serviços" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#0F3C34] mb-4">
            Nossos Serviços
          </h2>
          <div className="w-20 h-1 bg-[#C18B5E] mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Móveis de qualidade, montadores experientes e entrega rápida
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="w-16 h-16 bg-[#0F3C34] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#C18B5E] transition-colors">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#0F3C34] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
