import React from 'react';

export default function Guarantee() {
  return (
    <section className="py-10 md:py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white border border-brand-highlight/30 rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-highlight/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 -z-10 translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 relative z-10">
          <div className="shrink-0">
            <img 
              src="/garantia.webp" 
              alt="Garantia de 7 Dias" 
              className="w-32 h-32 md:w-40 md:h-40 object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300 mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-balance font-heading font-extrabold text-brand-secondary mb-4 text-center md:text-left leading-tight">
              Garantia Incondicional de 7 Dias
            </h2>
            
            <p className="text-gray-700 text-base md:text-lg mb-6 leading-relaxed">
              Isso significa que, dentro de 7 dias, se você achar que:
            </p>
            
            <ul className="space-y-3 text-gray-700 mb-6">
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-highlight shrink-0"></div>
                <p>O material não ajuda na organização da alimentação do seu cão</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-highlight shrink-0"></div>
                <p>Os cardápios e orientações não fazem sentido para a sua realidade</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-highlight shrink-0"></div>
                <p>Ou simplesmente não quiser continuar com o produto</p>
              </li>
            </ul>

            <div className="bg-brand-support/50 border-l-4 border-brand-highlight p-4 rounded-r-lg mb-6 text-gray-700 italic text-sm md:text-base">
              "Essa garantia existe porque acreditamos no valor prático deste material. Você não está comprando uma promessa. Está comprando um plano alimentar organizado, pronto para consultar e aplicar."
            </div>

            <p className="font-bold text-brand-secondary text-lg">
              Se não fizer sentido para você, devolvemos 100% do seu dinheiro. <span className="text-brand-highlight">O risco fica totalmente do nosso lado.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
