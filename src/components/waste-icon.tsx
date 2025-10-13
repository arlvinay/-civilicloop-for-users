import { FileText, Trash2, GlassWater, Cpu, Apple, Wind } from 'lucide-react';
import type { WasteType } from '@/lib/types';

interface WasteIconProps {
  type: WasteType;
  className?: string;
}

export function WasteIcon({ type, className }: WasteIconProps) {
  const commonClass = `h-6 w-6 ${className}`;
  switch (type) {
    case 'Paper':
      return <FileText className={commonClass} />;
    case 'Plastic':
      return <Trash2 className={commonClass} />;
    case 'Glass':
      return <GlassWater className={commonClass} />;
    case 'E-waste':
      return <Cpu className={commonClass} />;
    case 'Organic':
        return <Apple className={commonClass} />;
    case 'Metal':
        return <Wind className={commonClass} />; // No perfect icon, using this as a stand-in
    default:
      return null;
  }
}
