import { cn } from '../../lib/utils';
import { AvatarSize } from '../../lib/types';
import { User } from 'lucide-react';

interface ProfileAvatarProps {
  src?: string;
  alt: string;
  size?: AvatarSize;
  className?: string;
}

const avatarSizes: Record<AvatarSize, string> = {
  small: 'w-8 h-8',
  large: 'w-12 h-12',
};

export function ProfileAvatar({ 
  src, 
  alt, 
  size = 'large', 
  className 
}: ProfileAvatarProps) {
  if (!src) {
    return (
      <div className={cn(
        'rounded-full bg-gray-200 flex items-center justify-center',
        avatarSizes[size],
        className
      )}>
        <User className={cn(
          'text-gray-500',
          size === 'small' ? 'w-4 h-4' : 'w-6 h-6'
        )} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={cn(
        'rounded-full object-cover',
        avatarSizes[size],
        className
      )}
    />
  );
}
