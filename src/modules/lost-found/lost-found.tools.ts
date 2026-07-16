import { ToolDecorator as Tool, Widget, ExecutionContext, Injectable, z } from '@nitrostack/core';
import { LostFoundService } from './lost-found.service.js';
import { ReportItemInputSchema, SearchItemsInputSchema } from '../../shared/schemas.js';

// Explicit deps for ESM compatibility (matches the pattern used elsewhere in this template)
@Injectable({ deps: [LostFoundService] })
export class LostFoundTools {
    constructor(private readonly lostFoundService: LostFoundService) { }

    @Tool({
        name: 'report_lost_item',
        description: 'Report a lost item found on campus, adding it to the lost & found database.',
        inputSchema: ReportItemInputSchema,
        examples: {
            request: {
                itemName: 'Black Umbrella',
                category: 'other',
                locationFound: 'Bus Stop, North Campus Loop',
                description: 'Compact black umbrella with a wooden handle, left folded on the bench.',
            },
            response: {
                item: {
                    id: 'item-007',
                    itemName: 'Black Umbrella',
                    category: 'other',
                    locationFound: 'Bus Stop, North Campus Loop',
                    dateFound: '2026-07-17',
                    status: 'unclaimed',
                    description: 'Compact black umbrella with a wooden handle, left folded on the bench.',
                },
            },
        },
    })
    async reportLostItem(args: z.infer<typeof ReportItemInputSchema>, ctx: ExecutionContext) {
        const item = this.lostFoundService.addItem(args);

        ctx.logger.info('Reported lost item', { id: item.id, itemName: item.itemName });

        return { item };
    }

    @Tool({
        name: 'search_lost_items',
        description: 'Search lost & found items on campus by category, status, and/or keyword.',
        inputSchema: SearchItemsInputSchema,
        examples: {
            request: { category: 'electronics', status: 'unclaimed' },
            response: {
                items: [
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
                        id: 'item-004',
                        itemName: 'Silver MacBook Charger',
                        category: 'electronics',
                        locationFound: 'Engineering Building, Room 214',
                        dateFound: '2026-07-11',
                        status: 'unclaimed',
                        description: '65W USB-C charger with a frayed cable near the plug end.',
                    },
                ],
                count: 2,
            },
        },
    })
    @Widget({ route: 'lost-found-list', prefersBorder: true })
    async searchLostItems(args: z.infer<typeof SearchItemsInputSchema>, ctx: ExecutionContext) {
        const items = this.lostFoundService.searchItems(args);

        ctx.logger.info('Searched lost items', { filters: args, count: items.length });

        return {
            items,
            count: items.length,
        };
    }
}