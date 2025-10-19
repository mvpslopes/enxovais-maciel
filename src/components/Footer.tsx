// Logo importado via imagem

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0F3C34] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <div className="flex items-center mb-6">
            <img 
              src="/logo.png" 
              alt="Enxovais Maciel Logo" 
              className="h-16 w-auto object-contain"
            />
          </div>

          <nav className="flex flex-wrap justify-center gap-6 mb-8">
            {['Início', 'Projetos', 'Serviços', 'Produtos', 'Contato'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-gray-300 hover:text-[#C18B5E] transition-colors"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="text-center text-gray-400 text-sm">
            <p className="mb-2">
              Rua Benedito Valadares, 218 - Centro - Ouro Branco - MG
            </p>
            <p className="mb-4">
              Telefone: (31) 3741-1729
            </p>
            <p>
              © 2025 Enxovais Maciel - Móveis de qualidade em Ouro Branco e região.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
