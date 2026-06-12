import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Esse material serve para qualquer raça de cão idoso?',
      answer: 'Sim. O material foi desenvolvido para cães idosos de diferentes portes e raças, utilizando orientações simples e fáceis de adaptar.'
    },
    {
      question: 'Preciso cozinhar todos os dias para seguir o cardápio?',
      answer: 'Não. O material ensina como organizar as refeições para que você possa preparar em lotes e otimizar seu tempo.'
    },
    {
      question: 'Meu cão ainda come ração. Posso utilizar o material?',
      answer: 'Sim. Incluímos um guia detalhado de transição para que você possa introduzir a alimentação natural de forma segura e gradativa.'
    },
    {
      question: 'O acesso ao material é imediato após a compra?',
      answer: 'Sim, imediatamente! Assim que seu pagamento for confirmado (Pix e Cartão aprovam na hora), você receberá um e-mail com seus dados de acesso.'
    },
    {
      question: 'Vou receber orientações sobre a transição da ração para alimentação natural?',
      answer: 'Sim, o material conta com um guia passo a passo focado exatamente na transição da ração para o alimento natural do cão idoso.'
    },
    {
      question: 'Esse material serve para quem nunca fez alimentação natural?',
      answer: 'Com certeza. O guia foi feito especialmente para tutores iniciantes, com orientações claras de porções, ingredientes e preparo.'
    },
    {
      question: 'O acesso é vitalício ou existe mensalidade?',
      answer: 'O seu acesso é vitalício e o pagamento é único. Você não pagará nenhuma mensalidade.'
    },
    {
      question: 'Como funciona a garantia?',
      answer: 'Você tem 7 dias de garantia incondicional. Se não gostar do material por qualquer motivo, basta enviar um e-mail e devolvemos 100% do seu dinheiro.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-10 md:py-12 px-4 bg-brand-support/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-balance font-heading font-bold text-brand-secondary mb-4 max-w-2xl mx-auto leading-tight">
            Perguntas Frequentes
          </h2>
          <p className="text-gray-600">
            Confira as respostas para as perguntas mais comuns.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm transition-all duration-200"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
              >
                <span className="font-semibold text-brand-secondary pr-8">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-brand-primary shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-56 pb-5 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-600 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
