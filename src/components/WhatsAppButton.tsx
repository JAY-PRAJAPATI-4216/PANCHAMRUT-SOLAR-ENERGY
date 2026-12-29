import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  message?: string;
  className?: string;
  variant?: 'solid' | 'outline' | 'floating';
  children?: React.ReactNode;
}

const WHATSAPP_NUMBER = "917016103662";

export default function WhatsAppButton({
  message = "Hello Panchamrut Solar Energy, I would like to know more about your solar solutions.",
  className = "",
  variant = 'solid',
  children = "WhatsApp Us"
}: WhatsAppButtonProps) {
  const encodedMessage = encodeURIComponent(message);
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  if (variant === 'floating') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className={`fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[var(--color-brand-sky)] hover:bg-sky-700 text-white rounded-full shadow-lg hover:scale-110 transition-all duration-200 ${className}`}
      >
        <MessageCircle size={28} />
      </a>
    );
  }

  const baseClasses = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200";
  const variants = {
    solid: "bg-[var(--color-brand-sky)] hover:bg-sky-700 text-white shadow-md hover:shadow-lg",
    outline: "border-2 border-[var(--color-brand-sky)] text-[var(--color-brand-sky)] hover:bg-[var(--color-brand-sky)] hover:text-white"
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      <MessageCircle size={20} />
      {children}
    </a>
  );
}
