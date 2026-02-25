import React from 'react';
import { ShoppingCart, Menu, Truck, RefreshCw, ShieldCheck, ChevronRight, ChevronsRight } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1d1f] selection:bg-secondary/30">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 bg-black/80 backdrop-blur-xl border-b-[0.5px] border-white/10 text-white">
        <div className="max-w-[980px] mx-auto px-4 h-12 flex items-center justify-between text-xs font-medium">
          <button className="p-1 -ml-1 opacity-80 hover:opacity-100 transition-opacity">
            <Menu size={20} strokeWidth={1.5} />
          </button>
          <div className="flex-1 flex justify-center">
            <img src="/YgorStoreLogo.png" alt="YgorStore" className="h-10 w-auto object-contain" />
          </div>
          <button className="p-1 -mr-1 relative opacity-80 hover:opacity-100 transition-opacity">
            <ShoppingCart size={20} strokeWidth={1.5} />
            <span className="absolute top-0 right-0 bg-secondary text-primary text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center translate-x-1 -translate-y-1">
              2
            </span>
          </button>
        </div>
      </header>

      <main className="pt-12">
        {/* Hero Section */}
        <section className="pt-20 pb-16 md:pt-28 md:pb-20 bg-white flex flex-col items-center text-center overflow-hidden">
          <div className="max-w-[980px] mx-auto px-4 w-full">
            <h2 className="text-[3rem] md:text-[5.5rem] font-semibold leading-[1.05] tracking-tighter mb-4">
              O iPhone perfeito.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900">Na sua porta hoje.</span>
            </h2>
            <p className="text-xl md:text-2xl text-[#86868b] font-medium tracking-tight mb-10 max-w-2xl mx-auto">
              Experiência premium. Entrega expressa.<br className="hidden md:block" /> E a melhor avaliação do seu usado.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <button className="bg-primary hover:bg-primary/90 text-white text-[15px] font-medium py-3 px-8 rounded-full transition-colors hidden md:block">
                Comprar agora
              </button>
              <button className="bg-primary hover:bg-primary/90 text-white text-[15px] font-medium py-3 px-8 rounded-full transition-colors md:hidden w-full max-w-xs">
                Comprar agora
              </button>
              <button className="text-[#0066cc] hover:underline text-[15px] font-medium flex items-center justify-center gap-1 group w-full sm:w-auto mt-2 sm:mt-0">
                Falar com consultor <ChevronRight size={14} strokeWidth={2.5} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="w-full max-w-[1024px] mx-auto px-4 md:px-8 relative">
            <div className="aspect-[4/3] md:aspect-[21/9] w-full relative rounded-3xl md:rounded-[2.5rem] overflow-hidden bg-[#f5f5f7] flex items-center justify-center">
              <img
                src="https://www.apple.com/br/home/heroes/25_iphone-family_11/images/hero_iphone_family__fuz5j2v5xx6y_small_2x.jpg"
                alt="Família iPhone"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* Info Grid (Apple style feature highlights) */}
        <section className="py-20 bg-[#f5f5f7]">
          <div className="max-w-[980px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center text-[#1d1d1f]">
            <div className="flex flex-col items-center">
              <Truck className="w-12 h-12 mb-5 text-[#1d1d1f]" strokeWidth={1} />
              <h3 className="text-xl font-semibold tracking-tight mb-3">Entrega Expressa.</h3>
              <p className="text-[15px] leading-relaxed text-[#86868b] max-w-[260px]">Seu novo iPhone nas suas mãos o mais rápido possível, com total segurança.</p>
            </div>
            <div className="flex flex-col items-center">
              <RefreshCw className="w-12 h-12 mb-5 text-[#1d1d1f]" strokeWidth={1} />
              <h3 className="text-xl font-semibold tracking-tight mb-3">Aceitamos seu usado.</h3>
              <p className="text-[15px] leading-relaxed text-[#86868b] max-w-[260px]">Use seu aparelho atual como parte do pagamento com a melhor avaliação.</p>
            </div>
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-12 h-12 mb-5 text-[#1d1d1f]" strokeWidth={1} />
              <h3 className="text-xl font-semibold tracking-tight mb-3">Garantia de Loja.</h3>
              <p className="text-[15px] leading-relaxed text-[#86868b] max-w-[260px]">Compre com tranquilidade. Todos os aparelhos são testados e possuem garantia.</p>
            </div>
          </div>
        </section>

        {/* Feature Sections (Zig-Zag) */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="max-w-[1100px] mx-auto px-6">

            {/* Feature 1: Image Left, Text Right */}
            <div className="flex flex-col md:flex-row items-center gap-16 mb-24 md:mb-32">
              {/* Image Side */}
              <div className="w-full md:w-1/2 relative flex justify-center items-center px-4 md:px-8">
                <div className="relative w-full overflow-hidden rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] group">
                  <img src="https://www.apple.com/br/iphone/home/images/overview/select/iphone_16__drr03yfz644m_large.jpg" alt="iPhone 16" className="w-full h-auto object-cover object-center group-hover:scale-105 transition-transform duration-700" />
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2 text-left">
                <h2 className="text-4xl md:text-[2.75rem] font-bold tracking-tight text-[#1d1d1f] leading-tight mb-6">
                  iPhone 16 e <br /> iPhone 16 Plus
                </h2>
                <p className="text-[17px] text-[#1d1d1f] font-semibold mb-4 max-w-md">
                  A excelência que você conhece com o melhor custo-benefício.
                </p>
                <p className="text-[16px] text-[#86868b] font-medium leading-relaxed mb-8 max-w-md">
                  Contam com a proteção Ceramic Shield na parte frontal, exclusiva do iPhone e mais resistente que qualquer vidro de smartphone, além de uma bateria que dura o dia todo.
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium py-3 px-6 rounded-xl transition-colors flex items-center gap-1 shadow-md hover:shadow-lg">
                    Comprar Agora <ChevronsRight size={20} strokeWidth={2.5} className="ml-1" />
                  </button>
                  <a href="#" className="font-bold text-[#1d1d1f] hover:text-[#2563eb] transition-colors flex items-center gap-1 group text-[17px]">
                    Saiba mais <ChevronsRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>

            {/* Feature 2: Text Left, Image Right */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-16">
              {/* Image Side */}
              <div className="w-full md:w-1/2 relative flex justify-center items-center px-4 md:px-8">
                <div className="relative w-full overflow-hidden rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] group">
                  <img src="https://www.apple.com/br/iphone/home/images/overview/select/iphone_17pro__0s6piftg70ym_large.jpg" alt="iPhone 17 Pro" className="w-full h-auto object-cover object-center group-hover:scale-105 transition-transform duration-700" />
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2 text-left">
                <h2 className="text-4xl md:text-[2.75rem] font-bold tracking-tight text-[#1d1d1f] leading-tight mb-6">
                  Disponível em <br /> cinco cores incríveis
                </h2>
                <p className="text-[17px] text-[#1d1d1f] font-semibold mb-4 max-w-md">
                  Encontre o estilo que combina com você.
                </p>
                <p className="text-[16px] text-[#86868b] font-medium leading-relaxed mb-8 max-w-md">
                  Mergulhe em uma nova experiência visual com tela Super Retina XDR e descubra o poder do chip A15 Bionic para todas as suas tarefas do dia a dia.
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium py-3 px-6 rounded-xl transition-colors flex items-center gap-1 shadow-md hover:shadow-lg">
                    Comprar Agora <ChevronsRight size={20} strokeWidth={2.5} className="ml-1" />
                  </button>
                  <a href="#" className="font-bold text-[#1d1d1f] hover:text-[#2563eb] transition-colors flex items-center gap-1 group text-[17px]">
                    Saiba mais <ChevronsRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Showcase / Product Lineup */}
        <section className="py-24 bg-[#f5f5f7]">
          <div className="max-w-[980px] mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-4">Destaques da semana.</h2>
              <p className="text-xl text-[#86868b] font-medium tracking-tight">Qual é o iPhone ideal para você?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* Product Card 1 */}
              <div className="bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-sm">
                <span className="text-[#bf4800] text-xs font-semibold tracking-widest uppercase mb-4">Seminovo Premium</span>
                <h4 className="text-[28px] font-semibold tracking-tight mb-1">iPhone 17 Pro</h4>
                <p className="text-[#1d1d1f] text-sm mb-6">128GB • Grafite • Bateria 95%</p>
                <div className="w-full aspect-[4/5] mb-8 mt-2 rounded-2xl overflow-hidden group shadow-sm bg-[#f5f5f7]">
                  <img src="https://www.apple.com/br/iphone/home/images/overview/select/iphone_17pro__0s6piftg70ym_large.jpg" alt="iPhone 17 Pro" className="w-full h-full object-cover object-bottom group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="mt-auto flex flex-col items-center w-full">
                  <span className="block text-lg font-medium mb-4">A partir de R$ 9.299</span>
                  <button className="bg-[#0071e3] hover:bg-[#0077ED] text-white text-[15px] font-normal py-1.5 px-4 rounded-full transition-colors w-auto">
                    Comprar
                  </button>
                </div>
              </div>

              {/* Product Card 2 */}
              <div className="bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-sm">
                <span className="text-[#bf4800] text-xs font-semibold tracking-widest uppercase mb-4">Lançamento</span>
                <h4 className="text-[28px] font-semibold tracking-tight mb-1">iPhone Air</h4>
                <p className="text-[#1d1d1f] text-sm mb-6">128GB • Prateado • Lacrado</p>
                <div className="w-full aspect-[4/5] mb-8 mt-2 rounded-2xl overflow-hidden group shadow-sm bg-[#f5f5f7]">
                  <img src="https://www.apple.com/br/iphone/home/images/overview/select/iphone_air__f0t56fef3oey_large.jpg" alt="iPhone Air" className="w-full h-full object-cover object-bottom group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="mt-auto flex flex-col items-center w-full">
                  <span className="block text-lg font-medium mb-4">A partir de R$ 8.999</span>
                  <button className="bg-[#0071e3] hover:bg-[#0077ED] text-white text-[15px] font-normal py-1.5 px-4 rounded-full transition-colors w-auto">
                    Comprar
                  </button>
                </div>
              </div>

              {/* Product Card 3 */}
              <div className="bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-sm">
                <span className="text-[#bf4800] text-xs font-semibold tracking-widest uppercase mb-4">Novidade</span>
                <h4 className="text-[28px] font-semibold tracking-tight mb-1">iPhone 16e</h4>
                <p className="text-[#1d1d1f] text-sm mb-6">128GB • Branco • Lacrado</p>
                <div className="w-full aspect-[4/5] mb-8 mt-2 rounded-2xl overflow-hidden group shadow-sm bg-[#f5f5f7]">
                  <img src="https://www.apple.com/br/iphone/home/images/overview/select/iphone_16e__dar81seif0cy_large.jpg" alt="iPhone 16e" className="w-full h-full object-cover object-bottom group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="mt-auto flex flex-col items-center w-full">
                  <span className="block text-lg font-medium mb-4">A partir de R$ 5.499</span>
                  <button className="bg-[#0071e3] hover:bg-[#0077ED] text-white text-[15px] font-normal py-1.5 px-4 rounded-full transition-colors w-auto">
                    Comprar
                  </button>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* Floating WhatsApp Action (minimalist) */}
      <a href="https://wa.me/5527998040228?text=Olá! Gostaria de saber mais sobre os iPhones da loja." target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 transition-all z-50">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
      </a>
    </div>
  );
}

export default App;
