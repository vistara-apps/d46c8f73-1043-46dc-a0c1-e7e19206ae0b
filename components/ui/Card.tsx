import { cn } from '../../lib/utils';
import { CardVariant } from '../../lib/types';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  className?: string;
}

const cardVariants: Record<CardVariant, string> = {
  default: 'bg-surface shadow-card',
  elevated: 'bg-surface shadow-lg',
};

export function Card({ children, variant = 'default', className }: CardProps) {
  return (
    <div className={cn(
      'rounded-lg border border-gray-100 animate-slide-up',
      cardVariants[variant],
      className
    )}>
      {children}
    </div>
  );
}
