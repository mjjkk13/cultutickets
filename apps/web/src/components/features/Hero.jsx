import React, { useState } from 'react';
import Button from '../ui/Button';

/**
 * Hero Component - Sección principal con búsqueda
 * Principio SOLID: Single Responsibility - Solo maneja la presentación del hero
 */
const Hero = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() && onSearch) {
      onSearch(searchQuery);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-500">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse-slow" />
        <div className="absolute w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl top-1/2 right-0 animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute w-96 h-96 bg-accent-500/20 rounded-full blur-3xl bottom-0 left-1/3 animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 animate-float" style={{ animationDelay: '0s' }}>
          <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl rotate-12" />
        </div>
        <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: '1s' }}>
          <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full" />
        </div>
        <div className="absolute bottom-32 left-1/4 animate-float" style={{ animationDelay: '2s' }}>
          <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg rotate-45" />
        </div>
        <div className="absolute bottom-20 right-1/3 animate-float" style={{ animationDelay: '1.5s' }}>
          <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl -rotate-12" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-8 animate-scale-in">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            Tu plataforma de eventos favorita
          </div>

          {/* Main Heading */}
          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight">
            Vive la <span className="bg-gradient-to-r from-accent-400 to-secondary-400 bg-clip-text text-transparent">experiencia</span>
            <br />
            de tus eventos favoritos
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Descubre, reserva y disfruta los mejores eventos de música, teatro, deportes y más. Todo en un solo lugar.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto mb-8">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-accent-500 to-secondary-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-500" />
              <div className="relative flex items-center bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="flex-1 flex items-center gap-4 px-6 py-5">
                  <SearchIcon className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Buscar eventos, artistas, lugares..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 text-lg text-gray-900 placeholder-gray-400 outline-none bg-transparent"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="m-2 px-8 shadow-none"
                >
                  Buscar
                </Button>
              </div>
            </div>
          </form>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 text-white">
            <div className="text-center">
              <p className="font-display font-bold text-4xl sm:text-5xl mb-2">500+</p>
              <p className="text-white/80 text-sm sm:text-base">Eventos Activos</p>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="text-center">
              <p className="font-display font-bold text-4xl sm:text-5xl mb-2">50k+</p>
              <p className="text-white/80 text-sm sm:text-base">Usuarios Felices</p>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="text-center">
              <p className="font-display font-bold text-4xl sm:text-5xl mb-2">98%</p>
              <p className="text-white/80 text-sm sm:text-base">Satisfacción</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2 text-white/80">
            <span className="text-sm font-medium">Explorar</span>
            <ChevronDownIcon className="w-6 h-6" />
          </div>
        </div>
      </div>
    </div>
  );
};

// Icons
const SearchIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth={2}>
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

const ChevronDownIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);


export default Hero;