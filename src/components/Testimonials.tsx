import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Maria Silva',
    text: 'Excelente atendimento! Os móveis planejados transformaram completamente minha cozinha. Qualidade impecável e entrega no prazo.',
    rating: 5,
  },
  {
    name: 'João Santos',
    text: 'Profissionais muito competentes. Meu closet ficou perfeito, exatamente como eu imaginava. Recomendo!',
    rating: 5,
  },
  {
    name: 'Ana Paula',
    text: 'Adorei o resultado do meu quarto planejado. A equipe de montagem foi super cuidadosa e o acabamento ficou lindo.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#0F3C34]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-white mb-4">
            O que nossos clientes dizem
          </h2>
          <div className="w-20 h-1 bg-[#C18B5E] mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Satisfação garantida em cada projeto
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-lg relative"
            >
              <Quote className="absolute top-4 right-4 w-12 h-12 text-[#C18B5E] opacity-20" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C18B5E] text-[#C18B5E]" />
                ))}
              </div>
              <p className="text-gray-200 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <p className="text-white font-semibold">
                {testimonial.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
