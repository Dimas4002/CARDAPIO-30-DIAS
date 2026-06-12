export default function BonusSection() {
  const bonuses = [
    {
      title: 'BÔNUS 1: 10 Petiscos Saudáveis para Cães Idosos',
      description: 'Receitas simples para complementar a alimentação do seu pet.',
      value: 'R$ 27,90'
    },
    {
      title: 'BÔNUS 2: Calendário de Acompanhamento Alimentar',
      description: 'Monitore alimentação, energia e comportamento do seu cão.',
      value: 'R$ 27,90'
    },
    {
      title: 'BÔNUS 3: Checklist Mensal de Saúde do Cão Idoso',
      description: 'Acompanhe os principais sinais e hábitos do seu pet.',
      value: 'R$ 27,90'
    },
    {
      title: 'BÔNUS 4: 20 Sinais de Alerta do Cão Idoso',
      description: 'Guia visual para identificar quando é hora de procurar ajuda veterinária.',
      value: 'R$ 27,90'
    }
  ];

  return (
    <section className="py-10 md:py-12 px-4 bg-white border-y border-brand-primary/20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-balance font-heading font-extrabold text-brand-secondary mb-4 max-w-4xl mx-auto leading-tight">
            <span className="text-red-600 block md:inline md:mr-3">E não para por aí!</span>
            Você também vai receber...
            <span className="inline-block mt-3 md:mt-0 md:ml-3 bg-brand-primary text-white px-5 py-2 rounded-xl whitespace-nowrap shadow-lg -rotate-2 transform">🔥 4 BÔNUS EXCLUSIVOS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bonuses.map((bonus, index) => (
            <div key={index} className="bg-brand-support border border-brand-primary/20 rounded-3xl p-6 md:p-8 flex flex-col shadow-sm">
              <h4 className="text-lg font-heading font-bold text-brand-secondary mb-2">
                {bonus.title}
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {bonus.description}
              </p>
              <div className="mt-auto">
                <div className="inline-block bg-brand-highlight/20 text-brand-highlight font-bold text-sm px-3 py-1 rounded-full">
                  <span className="line-through text-gray-500 font-normal mr-2">Valor: {bonus.value}</span>
                  GRÁTIS
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
