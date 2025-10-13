export type UserRole = 'generator' | 'collector';

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: UserRole;
  points?: number;
  address?: string;
}

export type WasteType = 'Paper' | 'Plastic' | 'Glass' | 'E-waste' | 'Organic' | 'Metal';

export type PickupStatus = 'requested' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';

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
  photoUrl?: string;
  estimatedWeightKg?: number;
  pointsEarned?: number;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  pointsRequired: number;
  imageUrl: string;
  imageHint: string;
}
