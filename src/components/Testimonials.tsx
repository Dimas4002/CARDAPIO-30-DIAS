import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Ana Paula R.',
      role: 'Tutora da Mel',
      content: '"Eu sempre ficava perdida tentando decidir o que dar para a minha cachorrinha de 12 anos. Com esse cardápio ficou tudo organizado e muito mais fácil de seguir."'
    },
    {
      name: 'Carlos Henrique M.',
      role: 'Tutor do Thor',
      content: '"Gostei porque é direto ao ponto. Não precisei pesquisar receitas nem montar nada. Já comecei a usar no mesmo dia."'
    },
    {
      name: 'Juliana S.',
      role: 'Tutora do Max',
      content: '"Meu cão já tem 10 anos e eu queria melhorar a alimentação dele sem complicação. O material é simples, bonito e fácil de entender."'
    },
    {
      name: 'Fernanda L.',
      role: 'Tutora da Luna',
      content: '"Valeu cada centavo. As porções por peso ajudaram muito porque eu sempre tinha dúvida sobre quantidade."'
    },
    {
      name: 'Ricardo A.',
      role: 'Tutor do Bob',
      content: '"Os bônus fizeram bastante diferença. O calendário de acompanhamento me ajudou a observar melhor o apetite e a disposição do meu cachorro."'
    },
    {
      name: 'Patrícia M.',
      role: 'Tutora da Nina',
      content: '"Material muito bem organizado. Dá para perceber que foi feito pensando em quem não entende nada de alimentação natural."'
    },
    {
      name: 'Marcos V.',
      role: 'Tutor do Simba',
      content: '"Gostei principalmente do guia de transição. Eu tinha receio de trocar a alimentação e fazer algo errado."'
    },
    {
      name: 'Camila F.',
      role: 'Tutora da Belinha',
      content: '"Meu cachorro aceitou muito bem as sugestões de refeições. Hoje tenho muito mais segurança para cuidar da alimentação dele."'
    },
    {
      name: 'Roberto C.',
      role: 'Tutor do Luke',
      content: '"Finalmente encontrei um material prático. Sem enrolação, sem termos difíceis e com tudo pronto para aplicar."'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 md:py-28 px-4 bg-gradient-to-br from-brand-support/30 to-brand-support/60 border-y border-brand-primary/10 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/40 rounded-full blur-3xl opacity-50 -z-0 translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto text-center mb-10 md:mb-14 relative z-10">
        <h2 className="text-3xl md:text-4xl text-balance font-heading font-bold text-brand-secondary mb-6 max-w-2xl mx-auto leading-tight">
          O que tutores de cães idosos estão dizendo
        </h2>
        <div className="flex flex-col items-center justify-center gap-2 mb-8">
          <div className="flex text-brand-primary">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-current" />
            ))}
          </div>
          <p className="font-bold text-gray-800 text-lg">
            4.9/5 <span className="text-gray-500 font-normal text-sm ml-2">– +2.500 avaliações</span>
          </p>
        </div>

        <div className="relative max-w-2xl mx-auto z-10">
          <div className="overflow-hidden bg-white p-10 md:p-14 rounded-3xl shadow-2xl shadow-brand-primary/10 border border-brand-primary/20 flex flex-col items-center text-center relative transition-shadow duration-300 hover:shadow-brand-primary/20">
            <div className="absolute -top-4 -left-2 text-brand-primary/10 text-[180px] font-serif leading-none select-none">"</div>
            <div className="flex mb-8 text-brand-primary relative z-10">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
            </div>
            
            <p className="text-gray-800 font-medium italic text-xl md:text-2xl leading-relaxed mb-10 min-h-[120px] flex items-center justify-center relative z-10">
              {testimonials[currentIndex].content}
            </p>
            
            <div className="relative z-10">
              <p className="font-bold text-brand-secondary text-xl">{testimonials[currentIndex].name}</p>
              <p className="text-sm font-medium text-brand-primary uppercase tracking-wider mt-1">{testimonials[currentIndex].role}</p>
            </div>
          </div>

          {/* Navigation Arrows (Hiding them if only 1 testimonial, but keeping code structure intact for styling, we'll render conditionally or just rely on CSS opacity, let's render conditionally) */}
          {testimonials.length > 1 && (
            <>
              <button 
                onClick={prevTestimonial}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 md:w-14 md:h-14 bg-white rounded-full shadow-xl flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white hover:scale-110 transition-all focus:outline-none z-20"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
              </button>
              
              <button 
                onClick={nextTestimonial}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 md:w-14 md:h-14 bg-white rounded-full shadow-xl flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white hover:scale-110 transition-all focus:outline-none z-20"
                aria-label="Próximo"
              >
                <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
              </button>
            </>
          )}

          {/* Indicators */}
          {testimonials.length > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentIndex === idx ? 'bg-brand-primary w-6' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Ir para avaliação ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
