import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function PreviewCarousel({ coverImage }: { coverImage?: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    '/previa-1.webp',
    '/previa-2.webp',
    '/previa-3.webp'
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="py-10 md:py-12 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-8 md:mb-10">
        <h2 className="text-2xl md:text-3xl lg:text-4xl text-balance font-heading font-bold text-brand-secondary mb-4 max-w-2xl mx-auto leading-tight">
          Uma pequena prévia do que você vai receber
        </h2>
        <p className="text-gray-600 text-lg">
          Conheça algumas das páginas que fazem parte do Cardápio de 30 Dias para Cães Idosos.
        </p>
      </div>

      <div className="relative bg-white p-4 pb-12 rounded-3xl shadow-2xl shadow-brand-primary/10 border-2 border-brand-primary/10 w-full max-w-md mx-auto">
        <div className="overflow-hidden rounded-2xl relative border border-gray-100 shadow-inner flex items-center justify-center bg-gray-50/50">
          <img 
            src={images[currentIndex]} 
            alt={`Preview ${currentIndex + 1}`} 
            className="w-full h-auto object-contain transition-opacity duration-300"
          />
        </div>
        
        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 bg-brand-primary shadow-xl rounded-full p-3 text-white hover:bg-brand-highlight hover:scale-110 transition-all z-10 block"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-7 h-7 md:w-8 md:h-8" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 bg-brand-primary shadow-xl rounded-full p-3 text-white hover:bg-brand-highlight hover:scale-110 transition-all z-10 block"
          aria-label="Next image"
        >
          <ChevronRight className="w-7 h-7 md:w-8 md:h-8" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex ? 'bg-brand-primary scale-125' : 'bg-brand-primary/20 hover:bg-brand-primary/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
