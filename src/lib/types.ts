export type UserRole = 'generator' | 'collector' | 'admin';

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: UserRole;
  address?: string;
  location?: {
    lat: number;
    lng: number;
  };
  // Deprecated points
  points?: number;
}

export type WasteType = 'Mixed Municipal Waste' | 'Recyclables' | 'Organic' | 'Hazardous';

export type PickupStatus = 'pending' | 'completed' | 'missed';

export interface Pickup {
  id: string;
  generatorId: string;
  generatorName: string;
  collectorId?: string;
  createdAt: Date;
  pickupDate: Date;
  status: PickupStatus;
  address: string;
  wasteTypes: WasteType[];
  quantityEstimate: string;
  estimatedWeightKg?: number;
}

export type ComplaintType = 'Missed Pickup' | 'Bin Overflowing' | 'Improper Collection' | 'Other';
export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved' | 'Rejected';

export interface Complaint {
  id: string;
  userId: string;
  type: ComplaintType;
  description: string;
  photoUrl?: string;
  status: ComplaintStatus;
  createdAt: Date;
  resolvedAt?: Date;
}

export type VehicleStatus = 'On Duty' | 'Off Duty' | 'Breakdown' | 'Maintenance';

export interface Vehicle {
    id: string;
    plateNumber: string;
    driverName: string;
    status: VehicleStatus;
    currentLocation: {
        lat: number;
        lng: number;
    };
    routeId: string;
}

export interface Route {
    id: string;
    name: string;
    path: { lat: number, lng: number }[];
}
