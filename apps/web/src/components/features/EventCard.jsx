import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../ui/Card';
import Button from '../ui/Button';

/**
 * EventCard Component - Tarjeta de evento
 * Principio SOLID: Single Responsibility - Solo presenta la información del evento
 */
const EventCard = ({ event, onFavorite }) => {
  const {
    id,
    title,
    date,
    location,
    image,
    price,
    category,
    availableSeats,
    isFavorite = false
  } = event;

  const formatDate = (dateString) => {
    const options = { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Música': 'bg-purple-500',
      'Deportes': 'bg-green-500',
      'Teatro': 'bg-red-500',
      'Comedia': 'bg-yellow-500',
      'Conferencia': 'bg-blue-500',
    };
    return colors[category] || 'bg-gray-500';
  };

  const isLowAvailability = availableSeats < 50;

  return (
    <Card 
      variant="elevated" 
      hoverable 
      className="group animate-fade-in-up overflow-hidden"
    >
      {/* Image */}
      <Link to={`/events/${id}`} className="relative block">
        <Card.Image
          src={image}
          alt={title}
          aspectRatio="4/3"
          overlay
        />

        {/* Category Badge */}
        <div className={`absolute top-4 left-4 px-3 py-1.5 ${getCategoryColor(category)} text-white text-sm font-medium rounded-full backdrop-blur-sm`}>
          {category}
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            onFavorite?.(id);
          }}
          className={`absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-sm transition-all ${
            isFavorite
              ? 'bg-red-500 text-white scale-110'
              : 'bg-white/80 text-gray-700 hover:bg-white hover:scale-110'
          }`}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <HeartIcon filled={isFavorite} />
        </button>

        {/* Low Availability Badge */}
        {isLowAvailability && (
          <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-red-500 text-white text-sm font-medium rounded-full backdrop-blur-sm flex items-center gap-1.5 animate-pulse">
            <FireIcon className="w-4 h-4" />
            ¡Últimas entradas!
          </div>
        )}
      </Link>

      <Card.Body className="space-y-4">
        {/* Title */}
        <Link to={`/events/${id}`}>
          <Card.Title className="group-hover:text-primary-600 transition-colors line-clamp-2">
            {title}
          </Card.Title>
        </Link>

        {/* Info Grid */}
        <div className="space-y-3">
          {/* Date */}
          <div className="flex items-center gap-3 text-gray-600">
            <div className="flex-shrink-0 w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
              <CalendarIcon className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{formatDate(date)}</p>
              <p className="text-xs text-gray-500">20:00 hrs</p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 text-gray-600">
            <div className="flex-shrink-0 w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
              <MapPinIcon className="w-5 h-5 text-primary-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{location}</p>
              <p className="text-xs text-gray-500">{availableSeats} asientos disponibles</p>
            </div>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500 mb-1">Desde</p>
            <p className="text-2xl font-bold text-primary-600">{formatPrice(price)}</p>
          </div>
          <Link to={`/events/${id}`}>
            <Button variant="primary" size="md" className="group-hover:shadow-lg">
              Ver más
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
};

// Icons
const HeartIcon = ({ filled }) => (
  <svg className="w-6 h-6" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const CalendarIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const MapPinIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const FireIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
  </svg>
);

const ArrowRightIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
  </svg>
);

export default EventCard;