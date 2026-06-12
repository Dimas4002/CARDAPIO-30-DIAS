export default function Hero({ heroImage }: { heroImage?: string }) {
  const scrollToPricing = () => {
    const completo = document.getElementById('plano-completo');
    if (completo) {
      completo.scrollIntoView({ behavior: 'smooth', block: 'end' });
    } else {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-white pt-8 pb-10 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        
        {/* Title */}
        <h1 className="text-3xl md:text-5xl lg:text-6xl text-balance font-heading font-extrabold tracking-tight text-brand-secondary mb-8 leading-tight w-full mx-auto">
          Cardápio de 30 Dias para <span className="text-brand-primary">Cães Idosos</span>
        </h1>
        
        {/* Hero Image */}
        <div className="w-full max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-2xl relative bg-brand-support/20 mb-10">
          {heroImage ? (
            <img 
              src={heroImage} 
              alt="Cardápio de 30 Dias para Cães Idosos Ilustração" 
              className="w-full h-auto block"
            />
          ) : (
            <div className="text-blue-200 p-8 text-center flex flex-col items-center aspect-video justify-center">
               <span className="font-heading font-bold text-2xl mb-2 text-brand-yellow">CARDÁPIO CÃES IDOSOS</span>
               <span className="text-sm">Ilustração Fundo</span>
            </div>
          )}
          
          {/* subtle decorative blur */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>

        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl px-4">
          Saiba exatamente o que oferecer ao seu cão acima de 7 anos com refeições organizadas, porções por peso e guia de transição alimentar.
        </p>

        {/* Call to Action Button */}
        <div className="flex flex-col items-center">
          <button 
            onClick={scrollToPricing}
            className="w-fit px-8 py-3 md:py-4 bg-brand-primary hover:brightness-110 text-white font-bold text-base md:text-lg rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 mb-3"
          >
            ACESSAR AGORA
          </button>
          <p className="text-sm text-gray-500 font-medium flex items-center justify-center gap-1">
            Você recebe tudo na hora, direto no seu e-mail
          </p>
        </div>

      </div>
    </section>
  );
}
