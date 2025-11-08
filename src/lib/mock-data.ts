import type { UserProfile, Pickup, Complaint, Vehicle, Route } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const alexAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar-1');

export const mockUser: UserProfile = {
  uid: '1',
  email: 'citizen@example.com',
  displayName: 'Alex Doe',
  photoURL: alexAvatar?.imageUrl || 'https://picsum.photos/seed/alex/100/100',
  role: 'generator', // 'generator' is the citizen role
  address: '123 Green St, Eco City, 12345',
  location: {
    lat: 34.055,
    lng: -118.245,
  }
};

export const mockPickups: Pickup[] = [
  {
    id: 'pickup-1',
    generatorId: '1',
    generatorName: 'Alex Doe',
    collectorId: 'collector-A',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 2)),
    pickupDate: new Date(new Date().setDate(new Date().getDate() - 1)),
    status: 'completed',
    address: '123 Green St, Eco City',
    wasteTypes: ['Mixed Municipal Waste'],
    quantityEstimate: '2 bags',
    estimatedWeightKg: 5.5,
  },
  {
    id: 'pickup-2',
    generatorId: '1',
    generatorName: 'Alex Doe',
    collectorId: 'collector-B',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 8)),
    pickupDate: new Date(new Date().setDate(new Date().getDate() - 7)),
    status: 'completed',
    address: '123 Green St, Eco City',
    wasteTypes: ['Mixed Municipal Waste'],
    quantityEstimate: '1 box',
    estimatedWeightKg: 8.2,
  },
];

export const mockComplaints: Complaint[] = [
    {
        id: 'complaint-1',
        userId: '1',
        type: 'Missed Pickup',
        description: 'The truck did not service our street today during the scheduled time. My bins are still full.',
        status: 'In Progress',
        createdAt: new Date(new Date().setDate(new Date().getDate() - 1)),
        photoUrl: 'https://picsum.photos/seed/missedpickup/400/300'
    },
    {
        id: 'complaint-2',
        userId: '2',
        type: 'Bin Overflowing',
        description: 'The public bin on the corner of Elm and Oak is completely full and overflowing.',
        status: 'Resolved',
        createdAt: new Date(new Date().setDate(new Date().getDate() - 5)),
        resolvedAt: new Date(new Date().setDate(new Date().getDate() - 4)),
    }
]

export const mockVehicle: Vehicle = {
    id: 'vehicle-1',
    plateNumber: 'WO-54-ECO',
    driverName: 'John Smith',
    status: 'On Duty',
    currentLocation: {
        lat: 34.0535,
        lng: -118.244,
    },
    routeId: 'route-101'
}

export const mockRoute: Route = {
    id: 'route-101',
    name: 'Green Valley Run',
    path: [
        { lat: 34.0522, lng: -118.2437 }, // Start
        { lat: 34.053, lng: -118.242 },
        { lat: 34.054, lng: -118.243 },
        { lat: 34.055, lng: -118.245 },
        { lat: 34.054, lng: -118.246 },
        { lat: 34.053, lng: -118.248 },
        { lat: 34.052, lng: -118.250 }, // End
    ]
}
