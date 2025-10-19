import { useState } from 'react';
import { MapPin, Phone, MessageCircle, Instagram, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Olá! Meu nome é ${formData.name}. ${formData.message}`;
    const whatsappUrl = `https://wa.me/5531374117294?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contato" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#0F3C34] mb-4">
            Entre em Contato
          </h2>
          <div className="w-20 h-1 bg-[#C18B5E] mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Solicite um orçamento sem compromisso
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Nome completo
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C18B5E] focus:border-transparent outline-none transition-all"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Telefone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C18B5E] focus:border-transparent outline-none transition-all"
                  placeholder="(31) 99999-9999"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Mensagem
                </label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C18B5E] focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Conte-nos sobre seu projeto..."
                />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-[#C18B5E] text-white rounded-lg font-medium hover:bg-[#A67348] transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Enviar mensagem
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-[#C18B5E] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#0F3C34] mb-2">Endereço</h3>
                  <p className="text-gray-600">
                    Rua Benedito Valadares, 218<br />
                    Centro - Ouro Branco - MG
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-[#C18B5E] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#0F3C34] mb-2">Telefone</h3>
                  <a
                    href="tel:+553137411729"
                    className="text-gray-600 hover:text-[#C18B5E] transition-colors"
                  >
                    (31) 3741-1729
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start gap-4">
                <MessageCircle className="w-6 h-6 text-[#C18B5E] flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-[#0F3C34] mb-3">WhatsApp</h3>
                  <a
                    href="https://wa.me/5531374117294"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Fale conosco
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start gap-4">
                <Instagram className="w-6 h-6 text-[#C18B5E] flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-[#0F3C34] mb-3">Instagram</h3>
                  <a
                    href="https://instagram.com/enxovaismacielob"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
                  >
                    <Instagram className="w-5 h-5" />
                    Siga-nos
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden shadow-md h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3761.2!2d-43.6889!3d-20.5219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDMxJzE4LjgiUyA0M8KwNDEnMjAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
