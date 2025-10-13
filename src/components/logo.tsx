import { Recycle } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <Recycle className="h-6 w-6" />
      </div>
      <h1 className="text-2xl font-bold text-primary font-headline">SmartWasteOS</h1>
    </div>
  );
}
