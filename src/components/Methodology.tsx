import { BookOpen, Puzzle, Star } from 'lucide-react';

export default function Methodology() {
  const steps = [
    {
      icon: BookOpen,
      title: 'Escolha o dia',
      description: 'Abra o cardápio e veja exatamente o que oferecer.'
    },
    {
      icon: Puzzle,
      title: 'Prepare a refeição',
      description: 'Utilize os ingredientes indicados de forma simples.'
    },
    {
      icon: Star,
      title: 'Acompanhe seu pet',
      description: 'Observe a alimentação com mais segurança e organização.'
    }
  ];

  return (
    <section className="py-10 md:py-12 px-4 bg-brand-support/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-balance font-heading font-bold text-brand-secondary mb-4 max-w-3xl mx-auto leading-tight">
            O caminho simples para organizar a alimentação do seu melhor amigo
          </h2>
          <p className="text-gray-600 text-lg">
            3 passos claros para começar hoje mesmo.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="bg-white border border-brand-green/30 rounded-2xl p-8 flex flex-col items-center text-center shadow-sm">
              <div className="bg-brand-green/10 p-4 rounded-full mb-6">
                <step.icon className="w-8 h-8 text-brand-green" />
              </div>
              <h3 className="text-lg font-heading font-bold text-brand-secondary mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
