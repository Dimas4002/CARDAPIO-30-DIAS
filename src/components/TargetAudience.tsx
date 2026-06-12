import { Users, Church, GraduationCap } from 'lucide-react';

export default function TargetAudience() {
  const audiences = [
    {
      icon: Users,
      title: 'Tutores de cães idosos',
      description: 'Que desejam oferecer uma alimentação mais organizada e saudável.'
    },
    {
      icon: Church,
      title: 'Donos de pets acima de 7 anos',
      description: 'Que têm dúvidas sobre o que oferecer nas refeições.'
    },
    {
      icon: GraduationCap,
      title: 'Pessoas que querem praticidade',
      description: 'Que buscam um plano pronto sem precisar montar cardápios do zero.'
    }
  ];

  return (
    <section className="py-10 md:py-12 px-4 max-w-5xl mx-auto">
      <h2 className="text-2xl md:text-3xl lg:text-4xl text-balance font-heading font-bold text-center text-brand-secondary mb-8 md:mb-10 max-w-3xl mx-auto leading-tight">
        O Cardápio de 30 Dias para Cães Idosos é para você que...
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {audiences.map((item, index) => (
          <div key={index} className="bg-white border text-center border-brand-primary/30 rounded-2xl p-8 flex flex-col items-center transition-all hover:shadow-lg hover:-translate-y-1">
            <div className="bg-brand-primary/10 p-4 rounded-full mb-6">
              <item.icon className="w-8 h-8 text-brand-primary" />
            </div>
            <h3 className="text-lg font-heading font-bold text-brand-secondary mb-3">{item.title}</h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
