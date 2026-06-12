import { useState, useEffect } from 'react';

export default function TopBanner() {
  const [isScrolled, setIsScrolled] = useState(false);
  const today = new Date().toLocaleDateString('pt-BR');
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`w-full py-1.5 px-2 shadow-md sticky top-0 z-50 flex justify-center items-center transition-colors duration-300 ${isScrolled ? 'bg-red-600/80 backdrop-blur-sm' : 'bg-red-600'}`}>
      <p className="text-white text-center text-[10px] sm:text-xs md:text-sm font-bold tracking-tight">
        ⚡ OFERTA ESPECIAL DISPONÍVEL APENAS HOJE {today}
      </p>
    </div>
  );
}
