import { cn } from '../../lib/utils';

interface FrameContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function FrameContainer({ children, className }: FrameContainerProps) {
  return (
    <div className={cn(
      'w-full max-w-xl mx-auto px-4 py-6 min-h-screen bg-background',
      className
    )}>
      <div className="animate-fade-in">
        {children}
      </div>
    </div>
  );
}
