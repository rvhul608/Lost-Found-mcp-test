import { z } from '@nitrostack/core';

/**
 * Full shape of a lost item record, as stored and returned by the service.
 * This is NOT a tool input schema — it's the canonical entity shape shared
 * across data/service/tools/widget.
 */
export const LostItemSchema = z.object({
    id: z.string().describe('Unique identifier for the lost item'),
    itemName: z.string().describe('Short name of the item, e.g. "Blue Hydro Flask"'),
    category: z.enum(['electronics', 'clothing', 'documents', 'other']).describe('Category of the item'),
    locationFound: z.string().describe('Where on campus the item was found'),
    dateFound: z.string().describe('Date the item was found, ISO format (YYYY-MM-DD)'),
    status: z.enum(['unclaimed', 'claimed']).describe('Whether the item has been claimed yet'),
    description: z.string().describe('Free-text description with identifying details'),
});
export type LostItem = z.infer<typeof LostItemSchema>;

/**
 * Input schema for the `report_lost_item` tool.
 * Only fields a reporter would actually supply — `id`, `dateFound`, and
 * `status` are set server-side by the service, not the caller.
 */
export const ReportItemInputSchema = z.object({
    itemName: z.string().describe('Short name of the item, e.g. "Blue Hydro Flask"'),
    category: z.enum(['electronics', 'clothing', 'documents', 'other']).describe('Category of the item'),
    locationFound: z.string().describe('Where on campus the item was found, e.g. "Library, 2nd floor"'),
    description: z.string().describe('Identifying details to help the owner recognize it'),
});
export type ReportItemInput = z.infer<typeof ReportItemInputSchema>;

/**
 * Input schema for the `search_lost_items` tool.
 * All fields optional — an empty object means "show everything".
 */
export const SearchItemsInputSchema = z.object({
    category: z.enum(['electronics', 'clothing', 'documents', 'other']).optional()
        .describe('Filter by category'),
    status: z.enum(['unclaimed', 'claimed']).optional()
        .describe('Filter by claim status'),
    keyword: z.string().optional()
        .describe('Free-text keyword to match against item name and description'),
});
export type SearchItemsInput = z.infer<typeof SearchItemsInputSchema>;