'use client';

import { useTheme, useWidgetState, useMaxHeight, useWidgetSDK } from '@nitrostack/widgets';

export const dynamic = 'force-dynamic';

import { LostItemCard } from '../../components/LostItemCard';

interface LostItem {
    id: string;
    itemName: string;
    category: 'electronics' | 'clothing' | 'documents' | 'other';
    locationFound: string;
    dateFound: string;
    status: 'unclaimed' | 'claimed';
    description: string;
}

interface WidgetData {
    items: LostItem[];
    count: number;
}

export default function LostFoundListWidget() {
    const theme = useTheme();
    const maxHeight = useMaxHeight();
    const isDark = theme === 'dark';

    const { getToolOutput } = useWidgetSDK();
    const data = getToolOutput<WidgetData>();

    const [state, setState] = useWidgetState<{ sortBy: 'date' | 'name' | 'status' }>(() => ({
        sortBy: 'date',
    }));

    if (!data || !data.items) {
        return (
            <div style={{ padding: '40px', textAlign: 'center', color: isDark ? '#fff' : '#000' }}>
                Loading lost items...
            </div>
        );
    }

    let sortedItems = [...data.items];
    switch (state?.sortBy) {
        case 'date':
            sortedItems.sort((a, b) => b.dateFound.localeCompare(a.dateFound));
            break;
        case 'name':
            sortedItems.sort((a, b) => a.itemName.localeCompare(b.itemName));
            break;
        case 'status':
            sortedItems.sort((a, b) => a.status.localeCompare(b.status));
            break;
    }

    return (
        <div style={{
            background: isDark ? '#0a0a0a' : '#f9fafb',
            minHeight: '400px',
            maxHeight: maxHeight || '600px',
            overflow: 'auto',
        }}>
            <div style={{
                background: isDark ? '#1a1a1a' : '#ffffff',
                borderBottom: `1px solid ${isDark ? '#333' : '#e5e7eb'}`,
                padding: '12px 16px',
                position: 'sticky',
                top: 0,
                zIndex: 10,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}>
                <div>
                    <h1 style={{ margin: '0 0 2px 0', fontSize: '18px', fontWeight: '700', color: isDark ? '#fff' : '#111' }}>
                        🔎 Lost & Found
                    </h1>
                    <p style={{ margin: 0, fontSize: '12px', color: isDark ? '#999' : '#666' }}>
                        {data.count} item{data.count !== 1 ? 's' : ''} found
                    </p>
                </div>

                <select
                    value={state?.sortBy || 'date'}
                    onChange={(e) => setState({ ...state, sortBy: e.target.value as any })}
                    style={{
                        padding: '6px 10px',
                        background: isDark ? '#1a1a1a' : '#fff',
                        border: `1px solid ${isDark ? '#444' : '#d1d5db'}`,
                        borderRadius: '6px',
                        color: isDark ? '#fff' : '#111',
                        fontSize: '12px',
                    }}
                >
                    <option value="date">📅 Newest</option>
                    <option value="name">🔤 Name</option>
                    <option value="status">📍 Status</option>
                </select>
            </div>

            <div style={{
                padding: '12px 16px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '12px',
            }}>
                {sortedItems.map(item => (
                    <LostItemCard key={item.id} item={item} />
                ))}
            </div>

            {sortedItems.length === 0 && (
                <div style={{ padding: '40px', textAlign: 'center', color: isDark ? '#666' : '#999' }}>
                    No items match those filters.
                </div>
            )}
        </div>
    );
}