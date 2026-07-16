import type { LostItem } from '../../shared/schemas.js';

/**
 * In-memory mock dataset. This array is mutated by the service (addItem,
 * markAsClaimed) so state persists for the life of the running process —
 * good enough for a practice/demo server, not for production.
 */
export const LOST_ITEMS: LostItem[] = [
    {
        id: 'item-001',
        itemName: 'Black iPhone 14',
        category: 'electronics',
        locationFound: 'Student Union, 1st floor lounge',
        dateFound: '2026-07-10',
        status: 'unclaimed',
        description: 'Black iPhone with a cracked screen protector, no case, found on a couch cushion.',
    },
    {
        id: 'item-002',
        itemName: 'Navy Blue Hoodie',
        category: 'clothing',
        locationFound: 'Gymnasium, locker room',
        dateFound: '2026-07-09',
        status: 'unclaimed',
        description: "Navy blue hoodie, size L, has 'Intramurals 2025' printed on the back.",
    },
    {
        id: 'item-003',
        itemName: "Driver's License",
        category: 'documents',
        locationFound: 'Main Library, 2nd floor study room',
        dateFound: '2026-07-08',
        status: 'claimed',
        description: "State driver's license, found tucked inside a textbook.",
    },
    {
        id: 'item-004',
        itemName: 'Silver MacBook Charger',
        category: 'electronics',
        locationFound: 'Engineering Building, Room 214',
        dateFound: '2026-07-11',
        status: 'unclaimed',
        description: '65W USB-C charger with a frayed cable near the plug end.',
    },
    {
        id: 'item-005',
        itemName: 'Red Water Bottle',
        category: 'other',
        locationFound: 'Dining Hall, near the salad bar',
        dateFound: '2026-07-12',
        status: 'unclaimed',
        description: 'Red insulated water bottle with a dented cap and a small sticker of a mountain.',
    },
    {
        id: 'item-006',
        itemName: 'Prescription Glasses',
        category: 'other',
        locationFound: 'Chemistry Lab, bench 3',
        dateFound: '2026-07-06',
        status: 'claimed',
        description: 'Thin wire-frame prescription glasses in a black hard case.',
    },
];