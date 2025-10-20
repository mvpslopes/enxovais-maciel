import { ArrowRight, MessageCircle } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="início" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <button
          onClick={() => scrollToSection('produtos')}
          className="inline-flex items-center gap-2 mx-auto mb-6 px-4 py-2 rounded-full bg-white/90 text-[#0F3C34] hover:bg-white shadow transition-all"
          title="Ir para o catálogo"
        >
          Novidade: catálogo com compra via WhatsApp
        </button>
        <h1 className="text-5xl md:text-7xl font-semibold text-white mb-6 animate-fade-in">
          Seu espaço, do seu jeito.
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-12 animate-slide-up">
          Móveis planejados com design, funcionalidade e sofisticação.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <button
            onClick={() => scrollToSection('produtos')}
            className="px-8 py-4 text-white rounded-lg font-medium transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            style={{ backgroundColor: '#0F3C34' }}
            onMouseEnter={(e) => (e.target as HTMLButtonElement).style.backgroundColor = '#1a4d42'}
            onMouseLeave={(e) => (e.target as HTMLButtonElement).style.backgroundColor = '#0F3C34'}
          >
            Comprar agora
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => scrollToSection('serviços')}
            className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-[#0F3C34] transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            Conheça nossos serviços
          </button>
          <button
            onClick={() => scrollToSection('contato')}
            className="px-8 py-4 bg-white text-[#0F3C34] rounded-lg font-medium hover:bg-gray-100 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            Solicitar orçamento
          </button>
        </div>

        <a
          href="https://api.whatsapp.com/send?phone=5531374117294"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-8 text-white hover:text-[#C18B5E] transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          <span>(31) 3741-1729</span>
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
