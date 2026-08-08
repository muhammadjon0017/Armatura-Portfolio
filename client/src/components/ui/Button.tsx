import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'gold' | 'ghost';
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  full?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'gold',
  onClick,
  className = '',
  type = 'button',
  full,
}) => {
  const base =
    variant === 'gold'
      ? 'btn-gold'
      : 'btn-ghost';
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`${base} ${full ? 'w-full' : ''} ${className}`}
    >
      {children}
    </motion.button>
  );
};
