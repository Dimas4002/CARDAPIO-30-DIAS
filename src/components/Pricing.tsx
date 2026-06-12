import { CheckCircle2 } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-12 md:py-14 px-4 bg-brand-support/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-block bg-red-600 text-white font-bold uppercase tracking-widest text-sm md:text-base mb-6 px-6 py-2 rounded-full shadow-lg shadow-red-600/30 animate-pulse">
            ⏰ ÚLTIMA CHANCE — OFERTA TERMINA HOJE
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-balance font-heading font-extrabold text-brand-secondary mb-4 max-w-2xl mx-auto leading-tight">
            Escolha a opção ideal para você
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Ofereça uma alimentação mais saudável para o seu cão idoso com um material prático e pronto para usar.
          </p>
        </div>

        <div id="pricing-plans" className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-start">
          
          {/* Plano Básico */}
          <div className="bg-white border-2 border-gray-300 rounded-3xl p-8 shadow-sm flex flex-col h-full hover:border-gray-400 transition-colors">
            <h3 className="text-xl font-heading font-bold text-brand-secondary mb-4">Plano Básico</h3>
            <div className="mb-6">
              <span className="text-gray-500 line-through text-sm">De R$57 por</span>
              <div className="text-5xl font-heading font-extrabold text-brand-highlight mt-1">
                R$27,90
              </div>
            </div>
            
            <div className="flex-grow">
              <ul className="space-y-4 mb-8 text-gray-700">
                {['Cardápio de 30 Dias para Cães Idosos', 'Guia de Porções por Peso', 'Guia de Transição para Alimentação Natural', 'Acesso imediato', 'Garantia de 7 dias'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-highlight shrink-0 mt-0.5" />
                    <span className="leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a 
              href="https://pay.cakto.com.br/yb87zcm"
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit self-center py-3 px-8 bg-brand-secondary hover:brightness-110 text-white font-bold rounded-full transition-transform hover:scale-[1.02] active:scale-95 shadow-md text-sm md:text-base text-center"
            >
              QUERO O PLANO BÁSICO
            </a>
          </div>

          {/* Plano Premium */}
          <div id="plano-completo" className="bg-brand-support/60 border-2 border-brand-primary rounded-3xl p-8 shadow-xl relative flex flex-col h-full transform md:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-primary text-white text-xs font-bold uppercase py-1.5 px-4 rounded-full tracking-wider">
              Mais Escolhido
            </div>
            
            <h3 className="text-xl font-heading font-bold text-brand-secondary mb-4">Plano Completo</h3>
            <div className="mb-2">
              <span className="text-gray-500 line-through text-sm">De R$97,90 por</span>
              <div className="text-5xl font-heading font-extrabold text-brand-highlight mt-1">
                R$47,90
              </div>
            </div>
            <div className="text-brand-primary font-bold mb-6 text-sm">
              ✨ Economia de R$50,00
            </div>

            <p className="font-heading font-bold text-brand-secondary mb-4 pb-4 border-b border-gray-200">
              Inclui tudo do Plano Básico +
            </p>
            
            <div className="flex-grow space-y-3 mb-8">
              {[
                { title: 'BÔNUS 1: 10 Petiscos Saudáveis para Cães Idosos', price: 'R$27,90' },
                { title: 'BÔNUS 2: Calendário de Acompanhamento Alimentar', price: 'R$27,90' },
                { title: 'BÔNUS 3: Checklist Mensal de Saúde do Cão Idoso', price: 'R$27,90' },
                { title: 'BÔNUS 4: 20 Sinais de Alerta do Cão Idoso', price: 'R$27,90' }
              ].map((bonus, i) => (
                <div key={i} className="bg-white/80 border border-brand-primary/30 p-3 rounded-xl flex justify-between items-center text-sm gap-2">
                  <span className="font-semibold text-gray-800 leading-tight">{bonus.title}</span>
                  <span className="text-gray-400 line-through shrink-0 ml-1">{bonus.price}</span>
                </div>
              ))}
            </div>

            <a 
              href="https://pay.cakto.com.br/umye29w_900362"
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit self-center py-3 px-8 bg-brand-primary hover:brightness-110 text-white font-heading font-bold rounded-full transition-transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-brand-primary/30 text-sm md:text-base text-center"
            >
              QUERO O PLANO COMPLETO
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
