import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/components/useCart';

export default function AddToCartButton({
  children,
  serviceType,
  serviceName,
  amountCents = 0,
  details = {},
  description = '',
  className = 'bg-red-600 hover:bg-red-700 text-white',
  disabled = false,
}) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleClick = () => {
    addToCart({
      serviceType,
      service_name: serviceName,
      amount_cents: amountCents,
      description,
      details,
    });
    navigate('/cart');
  };

  return (
    <Button onClick={handleClick} className={className} disabled={disabled}>
      {children}
    </Button>
  );
}