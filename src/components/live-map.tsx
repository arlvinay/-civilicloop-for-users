'use client';

import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow } from '@vis.gl/react-google-maps';
import { mockVehicle } from '@/lib/mock-data';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Truck } from 'lucide-react';

export function LiveMap() {
    const position = { lat: mockVehicle.currentLocation.lat, lng: mockVehicle.currentLocation.lng };
    const [infoWindowOpen, setInfoWindowOpen] = useState(true);

    if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
        return (
            <div className="flex items-center justify-center h-full bg-muted rounded-lg">
                <div className="text-center p-4 bg-card/80 rounded-lg">
                    <h3 className="font-semibold text-card-foreground">Map Unavailable</h3>
                    <p className="text-sm text-muted-foreground">Google Maps API key is missing.</p>
                </div>
            </div>
        );
    }

    return (
        <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
            <div className="relative w-full h-full rounded-lg overflow-hidden">
                <Map
                    defaultCenter={position}
                    defaultZoom={15}
                    mapId="smartwasteos_map"
                    disableDefaultUI={true}
                >
                    <AdvancedMarker position={position} onClick={() => setInfoWindowOpen(true)}>
                         <Pin background={'#16A34A'} glyphColor={'#FFFFFF'} borderColor={'#16A34A'}>
                            <Truck />
                        </Pin>
                    </AdvancedMarker>
                    {infoWindowOpen && (
                         <InfoWindow position={position} onCloseClick={() => setInfoWindowOpen(false)}>
                            <div className='p-2'>
                                <p className='font-bold'>{mockVehicle.plateNumber}</p>
                                <p>Driver: {mockVehicle.driverName}</p>
                                <p>Status: {mockVehicle.status}</p>
                            </div>
                        </InfoWindow>
                    )}
                </Map>
            </div>
        </APIProvider>
    );
}
