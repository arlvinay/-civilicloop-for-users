import { Recycle } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Recycle className="h-8 w-8 text-primary" />
      <h1 className="text-2xl font-bold text-primary font-headline">EcoHaul</h1>
    </div>
  );
}
