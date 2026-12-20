import type { HostelPool } from '../src/domain/pools';
import type { MenuItem, RestaurantSummary } from '../src/mcp/types';

export const SEEDED_CAMPUS = 'North Campus';
export const SEEDED_HOSTEL = 'Hostel 4';

export const SEEDED_RESTAURANTS: RestaurantSummary[] = [
  {
    id: 'rest-campus-bowl',
    name: 'Campus Bowl Kitchen',
    cuisine: 'North Indian, Bowls',
    etaMinutes: 22,
    distanceKm: 1.4,
  },
  {
    id: 'rest-hostel-biryani',
    name: 'Hostel Biryani Co.',
    cuisine: 'Biryani, Combos',
    etaMinutes: 26,
    distanceKm: 1.9,
  },
];

export const SEEDED_MENU_ITEMS: MenuItem[] = [
  {
    id: 'meal-paneer-bowl',
    restaurantId: 'rest-campus-bowl',
    name: 'Paneer Makhani Rice Bowl',
    description: 'All-in campus portion with raita',
    pricePaise: 9900,
    isVeg: true,
    tag: '₹99 All-In',
  },
  {
    id: 'meal-chicken-thali',
    restaurantId: 'rest-campus-bowl',
    name: 'Homestyle Chicken Thali',
    description: '2 rotis, dal, rice & chicken curry',
    pricePaise: 14900,
    isVeg: false,
    tag: '₹149 All-In',
  },
  {
    id: 'meal-veg-biryani',
    restaurantId: 'rest-hostel-biryani',
    name: 'Hyderabadi Veg Dum Box',
    description: 'Served hot with mirchi ka salan',
    pricePaise: 9900,
    isVeg: true,
    tag: '₹99 All-In',
  },
  {
    id: 'meal-chicken-biryani',
    restaurantId: 'rest-hostel-biryani',
    name: 'Classic Chicken Biryani Box',
    description: 'Double masala, raita included',
    pricePaise: 14900,
    isVeg: false,
    tag: '₹149 All-In',
  },
];

export const SEEDED_POOLS: HostelPool[] = [
  {
    id: 'pool-dinner-8pm',
    title: '8 PM Dinner Drop',
    hostelName: 'Hostel 4',
    restaurantId: 'rest-campus-bowl',
    restaurantName: 'Campus Bowl Kitchen',
    cutoffMinutes: 20 * 60, // 8:00 PM (12 min from 7:48 PM seed)
    joinedCount: 9,
    extendedOnce: false,
    status: 'OPEN',
  },
  {
    id: 'pool-latenight-11pm',
    title: '11 PM Late-Night Drop',
    hostelName: 'Hostel 4',
    restaurantId: 'rest-hostel-biryani',
    restaurantName: 'Hostel Biryani Co.',
    cutoffMinutes: 23 * 60, // 11:00 PM
    joinedCount: 6,
    extendedOnce: false,
    status: 'OPEN',
  },
];
