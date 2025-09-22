import { cn } from '../../lib/utils';
import { formatPrice } from '../../lib/utils';
import { Star, Package } from 'lucide-react';

interface ProductCardProps {
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  rating?: number;
  className?: string;
}

export function ProductCard({
  name,
  description,
  price,
  imageUrl,
  rating,
  className
}: ProductCardProps) {
  return (
    <div className={cn('space-y-3', className)}>
      {/* Product Image */}
      <div className="aspect-video bg-gray-100 rounded-md overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="w-12 h-12 text-gray-400" />
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <div className="flex items-start justify-between">
          <h3 className="text-xl font-semibold text-text-primary leading-snug">
            {name}
          </h3>
          <div className="text-lg font-bold text-primary">
            {formatPrice(price)}
          </div>
        </div>

        <p className="text-base text-text-secondary leading-relaxed">
          {description}
        </p>

        {rating && (
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-text-primary">
              {rating}
            </span>
            <span className="text-sm text-text-secondary">
              (Based on customer reviews)
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
