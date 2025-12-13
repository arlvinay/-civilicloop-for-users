import { Sparkles } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <h1 className="text-xl font-bold text-primary font-headline">SWATCHH BHARAT NAVAJEEVAN</h1>
    </div>
  );
}
