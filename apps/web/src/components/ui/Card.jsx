import React from 'react';

/**
 * Card Component - Principio SOLID: Open/Closed
 * Abierto para extensión (subcomponentes), cerrado para modificación
 * 
 * @param {Object} props
 * @param {'default' | 'elevated' | 'bordered' | 'glass'} props.variant
 * @param {boolean} props.hoverable
 * @param {boolean} props.clickable
 * @param {Function} props.onClick
 * @param {string} props.className
 * @param {React.ReactNode} props.children
 */
const Card = ({
  variant = 'default',
  hoverable = false,
  clickable = false,
  onClick,
  className = '',
  children,
  ...rest
}) => {
  const baseClasses = 'relative flex flex-col bg-white rounded-2xl overflow-hidden transition-all duration-300';

  const variantClasses = {
    default: 'border border-gray-200',
    elevated: 'shadow-lg',
    bordered: 'border-2 border-primary-200',
    glass: 'bg-white/70 backdrop-blur-lg border border-white/30 shadow-xl',
  };

  const interactiveClasses = hoverable || clickable
    ? 'hover:-translate-y-1 hover:shadow-2xl cursor-pointer active:translate-y-0 active:shadow-xl'
    : '';

  const focusClasses = clickable
    ? 'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
    : '';

  const cardClasses = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${interactiveClasses}
    ${focusClasses}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const handleClick = (e) => {
    if (clickable && onClick) {
      onClick(e);
    }
  };

  const handleKeyPress = (e) => {
    if (clickable && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick?.(e);
    }
  };

  const cardProps = {
    className: cardClasses,
    onClick: handleClick,
    ...(clickable && {
      role: 'button',
      tabIndex: 0,
      onKeyPress: handleKeyPress,
    }),
    ...rest,
  };

  return <div {...cardProps}>{children}</div>;
};

/**
 * CardImage - Componente de imagen con aspect ratio
 */
Card.Image = ({ 
  src, 
  alt, 
  aspectRatio = '16/9',
  objectFit = 'cover',
  className = '',
  overlay = false,
  ...rest 
}) => (
  <div 
    className={`relative w-full bg-gray-200 overflow-hidden ${className}`}
    style={{ aspectRatio }}
    {...rest}
  >
    <img
      src={src}
      alt={alt}
      className={`w-full h-full transition-transform duration-500 hover:scale-105 object-${objectFit}`}
      loading="lazy"
    />
    {overlay && (
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
    )}
  </div>
);

/**
 * CardHeader - Encabezado de la tarjeta
 */
Card.Header = ({ className = '', children, ...rest }) => (
  <div 
    className={`px-6 py-6 border-b border-gray-200 ${className}`} 
    {...rest}
  >
    {children}
  </div>
);

/**
 * CardBody - Cuerpo principal
 */
Card.Body = ({ className = '', children, ...rest }) => (
  <div 
    className={`flex-1 px-6 py-6 ${className}`} 
    {...rest}
  >
    {children}
  </div>
);

/**
 * CardFooter - Pie de la tarjeta
 */
Card.Footer = ({ className = '', children, ...rest }) => (
  <div 
    className={`px-6 py-4 bg-gray-50 border-t border-gray-200 ${className}`} 
    {...rest}
  >
    {children}
  </div>
);

/**
 * CardTitle - Título de la tarjeta
 */
Card.Title = ({ 
  as: Component = 'h3', 
  className = '', 
  children, 
  ...rest 
}) => (
  <Component 
    className={`font-display font-semibold text-xl text-gray-900 mb-2 leading-tight ${className}`} 
    {...rest}
  >
    {children}
  </Component>
);

/**
 * CardDescription - Descripción
 */
Card.Description = ({ className = '', children, ...rest }) => (
  <p 
    className={`text-gray-600 leading-relaxed ${className}`} 
    {...rest}
  >
    {children}
  </p>
);

/**
 * CardBadge - Badge flotante sobre imagen
 */
Card.Badge = ({ 
  className = '', 
  variant = 'primary',
  children, 
  ...rest 
}) => {
  const variantClasses = {
    primary: 'bg-primary-600 text-white',
    success: 'bg-green-600 text-white',
    warning: 'bg-yellow-600 text-white',
    danger: 'bg-red-600 text-white',
  };

  return (
    <span 
      className={`absolute top-4 right-4 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
};

export default Card;