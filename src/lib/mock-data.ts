import type { UserProfile, Pickup, Reward } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const alexAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar-1');

export const mockUser: UserProfile = {
  uid: '1',
  email: 'alex@example.com',
  displayName: 'Alex',
  photoURL: alexAvatar?.imageUrl || 'https://picsum.photos/seed/alex/100/100',
  role: 'generator',
  points: 1250,
  address: '123 Green St, Eco City, 12345',
};

export const mockPickups: Pickup[] = [
  {
    id: 'pickup-1',
    generatorId: '1',
    generatorName: 'Alex',
    collectorId: 'collector-A',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 2)),
    pickupDate: new Date(new Date().setDate(new Date().getDate() - 1)),
    status: 'completed',
    address: '123 Green St, Eco City',
    wasteTypes: ['Plastic', 'Paper'],
    quantityEstimate: '2 bags',
    estimatedWeightKg: 5.5,
    pointsEarned: 55,
  },
  {
    id: 'pickup-2',
    generatorId: '1',
    generatorName: 'Alex',
    collectorId: 'collector-B',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 8)),
    pickupDate: new Date(new Date().setDate(new Date().getDate() - 7)),
    status: 'completed',
    address: '123 Green St, Eco City',
    wasteTypes: ['Glass'],
    quantityEstimate: '1 box',
    estimatedWeightKg: 8.2,
    pointsEarned: 82,
  },
  {
    id: 'pickup-3',
    generatorId: '2',
    generatorName: 'GreenBiz Inc.',
    createdAt: new Date(),
    pickupDate: new Date(new Date().getTime() + 2 * 60 * 60 * 1000), // 2 hours from now
    status: 'requested',
    address: '456 Recycle Ave, Eco City',
    wasteTypes: ['E-waste', 'Metal'],
    quantityEstimate: '5-6 items',
  },
  {
    id: 'pickup-4',
    generatorId: '1',
    generatorName: 'Alex',
    collectorId: 'collector-A',
    createdAt: new Date(),
    pickupDate: new Date(new Date().setDate(new Date().getDate() + 1)),
    status: 'accepted',
    address: '123 Green St, Eco City',
    wasteTypes: ['Organic'],
    quantityEstimate: '1 bin',
  },
  {
    id: 'pickup-5',
    generatorId: '3',
    generatorName: 'Eco Eats Cafe',
    createdAt: new Date(new Date().getTime() - 1 * 60 * 60 * 1000),
    pickupDate: new Date(new Date().getTime() + 4 * 60 * 60 * 1000), // 4 hours from now
    status: 'requested',
    address: '789 Planet Pl, Eco City',
    wasteTypes: ['Organic', 'Glass'],
    quantityEstimate: '3 large containers',
  },
];

const rewardTree = PlaceHolderImages.find(i => i.id === 'reward-tree');
const rewardDiscount = PlaceHolderImages.find(i => i.id === 'reward-discount');
const rewardCompost = PlaceHolderImages.find(i => i.id === 'reward-compost');
const rewardProduce = PlaceHolderImages.find(i => i.id === 'reward-produce');

export const mockRewards: Reward[] = [
  {
    id: 'reward-1',
    title: 'Plant a Tree',
    description: 'Redeem your points to have a tree planted in your name.',
    pointsRequired: 1000,
    imageUrl: rewardTree?.imageUrl || '',
    imageHint: rewardTree?.imageHint || '',
  },
  {
    id: 'reward-2',
    title: 'Cafe Discount',
    description: 'Get a 15% discount at our partner cafe, The Daily Grind.',
    pointsRequired: 500,
    imageUrl: rewardDiscount?.imageUrl || '',
    imageHint: rewardDiscount?.imageHint || '',
  },
  {
    id: 'reward-3',
    title: 'Bag of Compost',
    description: 'Receive a free bag of high-quality compost for your garden.',
    pointsRequired: 750,
    imageUrl: rewardCompost?.imageUrl || '',
    imageHint: rewardCompost?.imageHint || '',
  },
  {
    id: 'reward-4',
    title: 'Fresh Produce Box',
    description: 'A box of fresh, organic produce from a local farm.',
    pointsRequired: 1500,
    imageUrl: rewardProduce?.imageUrl || '',
    imageHint: rewardProduce?.imageHint || '',
  },
];

export const mockEarnings = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
        {
            label: 'This Week',
            data: [120, 150, 180, 130, 200, 250, 220],
            borderColor: 'hsl(var(--primary))',
            backgroundColor: 'hsla(var(--primary), 0.2)',
        },
        {
            label: 'Last Week',
            data: [100, 130, 160, 110, 180, 230, 200],
            borderColor: 'hsl(var(--secondary))',
            backgroundColor: 'hsla(var(--secondary), 0.2)',
        },
    ]
}
