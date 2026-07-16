import { Injectable } from '@nitrostack/core';
import { LOST_ITEMS } from './lost-found.data.js';
import type { LostItem, ReportItemInput, SearchItemsInput } from '../../shared/schemas.js';

@Injectable()
export class LostFoundService {
    /**
     * Get every item in the store, unfiltered.
     */
    getAllItems(): LostItem[] {
        return LOST_ITEMS;
    }

    /**
     * Get items matching the given filters. All filters are optional and
     * combine with AND — an empty filters object returns everything.
     */
    searchItems(filters: SearchItemsInput): LostItem[] {
        let items = [...LOST_ITEMS];

        if (filters.category) {
            items = items.filter(item => item.category === filters.category);
        }

        if (filters.status) {
            items = items.filter(item => item.status === filters.status);
        }

        if (filters.keyword) {
            const keyword = filters.keyword.toLowerCase();
            items = items.filter(item =>
                item.itemName.toLowerCase().includes(keyword) ||
                item.description.toLowerCase().includes(keyword)
            );
        }

        return items;
    }

    /**
     * Add a newly reported item to the store. Sets id, dateFound, and
     * status server-side so a caller can't spoof them.
     */
    addItem(newItem: ReportItemInput): LostItem {
        const item: LostItem = {
            id: `item-${String(LOST_ITEMS.length + 1).padStart(3, '0')}`,
            itemName: newItem.itemName,
            category: newItem.category,
            locationFound: newItem.locationFound,
            dateFound: new Date().toISOString().slice(0, 10),
            status: 'unclaimed',
            description: newItem.description,
        };

        LOST_ITEMS.push(item);
        return item;
    }

    /**
     * Mark an item as claimed by id. Returns the updated item, or
     * undefined if no item with that id exists.
     */
    markAsClaimed(id: string): LostItem | undefined {
        const item = LOST_ITEMS.find(i => i.id === id);
        if (!item) return undefined;

        item.status = 'claimed';
        return item;
    }
}