'use client';

import { useEffect, useRef } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useMap } from '@vis.gl/react-google-maps';
import { mockVehicle, mockRoute, mockUser } from '@/lib/mock-data';
import { useState } from 'react';
import { Truck, Home, Flag, CheckCheck } from 'lucide-react';

const RoutePolyline = () => {
    const map = useMap();
    const polylineRef = useRef<google.maps.Polyline>();

    useEffect(() => {
        if (!map) return;

        if (!polylineRef.current) {
            polylineRef.current = new google.maps.Polyline({
                path: mockRoute.path,
                strokeColor: '#0ea5e9',
                strokeOpacity: 0.8,
                strokeWeight: 4,
            });
            polylineRef.current.setMap(map);
        }
    }, [map]);

    return null;
}

const MapController = () => {
    const map = useMap();

    useEffect(() => {
        if (!map) return;

        const bounds = new google.maps.LatLngBounds();
        mockRoute.path.forEach(pos => bounds.extend(pos));
        if (mockUser.location) {
            bounds.extend(mockUser.location);
        }
        bounds.extend(mockVehicle.currentLocation);
        map.fitBounds(bounds, 100);
    }, [map]);

    return null;
}


export function LiveMap() {
    const vehiclePosition = mockVehicle.currentLocation;
    const userPosition = mockUser.location;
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
                    defaultZoom={12}
                    defaultCenter={vehiclePosition}
                    mapId="smartwasteos_map"
                    disableDefaultUI={true}
                    gestureHandling={'greedy'}
                >
                    <MapController />
                    <RoutePolyline />

                    {/* Vehicle Marker */}
                    <AdvancedMarker position={vehiclePosition} onClick={() => setInfoWindowOpen(true)}>
                         <Pin background={'#16A34A'} glyphColor={'#FFFFFF'} borderColor={'#16A34A'}>
                            <Truck />
                        </Pin>
                    </AdvancedMarker>

                    {/* User Home Marker */}
                    {userPosition && (
                        <AdvancedMarker position={userPosition}>
                            <Pin>
                                <Home />
                            </Pin>
                        </AdvancedMarker>
                    )}

                    {/* Route Start and End Markers */}
                    {mockRoute.path.length > 0 && (
                        <>
                            <AdvancedMarker position={mockRoute.path[0]}>
                                 <Pin background={'#4f46e5'} glyphColor={'#FFFFFF'} borderColor={'#4f46e5'}>
                                    <Flag/>
                                </Pin>
                            </AdvancedMarker>
                            <AdvancedMarker position={mockRoute.path[mockRoute.path.length - 1]}>
                                 <Pin background={'#4f46e5'} glyphColor={'#FFFFFF'} borderColor={'#4f46e5'}>
                                    <CheckCheck />
                                </Pin>
                            </AdvancedMarker>
                        </>
                    )}
                    
                    {infoWindowOpen && (
                         <InfoWindow position={vehiclePosition} onCloseClick={() => setInfoWindowOpen(false)}>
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
