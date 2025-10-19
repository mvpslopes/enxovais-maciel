export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Showroom Enxovais Maciel"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#C18B5E] rounded-lg -z-10"></div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-semibold text-[#0F3C34] mb-6">
              Sobre Nós
            </h2>
            <div className="w-20 h-1 bg-[#C18B5E] mb-6"></div>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              A <span className="font-semibold text-[#0F3C34]">Enxovais Maciel</span> transforma
              ambientes há anos em Ouro Branco e região. Especialistas em móveis planejados,
              oferecemos soluções personalizadas, montagem profissional e entrega rápida.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              Nossa missão é criar espaços que refletem sua personalidade e necessidades,
              combinando qualidade, design e funcionalidade em cada projeto.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-3xl font-bold text-[#C18B5E] mb-2">+1000</p>
                <p className="text-sm text-gray-600">Projetos Realizados</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-3xl font-bold text-[#C18B5E] mb-2">100%</p>
                <p className="text-sm text-gray-600">Satisfação</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
