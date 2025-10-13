import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function MapPlaceholder() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map-placeholder');

  return (
    <div className="relative w-full h-full bg-muted rounded-lg overflow-hidden">
      {mapImage && (
        <Image
          src={mapImage.imageUrl}
          alt={mapImage.description}
          data-ai-hint={mapImage.imageHint}
          fill
          className="object-cover"
        />
      )}
      <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
        <div className="text-center p-4 bg-card/80 rounded-lg">
          <h3 className="font-semibold text-card-foreground">Map View Unavailable</h3>
          <p className="text-sm text-muted-foreground">Live map integration is pending.</p>
        </div>
      </div>
    </div>
  );
}
