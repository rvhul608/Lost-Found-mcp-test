'use client';

import { useTheme } from '@nitrostack/widgets';
import { Smartphone, Shirt, FileText, Package, MapPin, Calendar } from 'lucide-react';

interface LostItem {
    id: string;
    itemName: string;
    category: 'electronics' | 'clothing' | 'documents' | 'other';
    locationFound: string;
    dateFound: string;
    status: 'unclaimed' | 'claimed';
    description: string;
}

interface LostItemCardProps {
    item: LostItem;
}

const CATEGORY_ICONS = {
    electronics: Smartphone,
    clothing: Shirt,
    documents: FileText,
    other: Package,
};

export function LostItemCard({ item }: LostItemCardProps) {
    const theme = useTheme();
    const isDark = theme === 'dark';

    const CategoryIcon = CATEGORY_ICONS[item.category];
    const isClaimed = item.status === 'claimed';

    return (
        <div style={{
            background: isDark ? '#1a1a1a' : '#ffffff',
            border: `1px solid ${isDark ? '#333' : '#e5e7eb'}`,
            borderRadius: '12px',
            overflow: 'hidden',
            opacity: isClaimed ? 0.65 : 1,
        }}>
            <div style={{
                position: 'relative',
                height: '100px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isDark ? '#111' : '#f3f4f6',
            }}>
                <CategoryIcon size={40} color={isDark ? '#666' : '#9ca3af'} />
                <div style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: isClaimed ? '#6b7280' : '#10b981',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                }}>
                    {isClaimed ? 'Claimed' : 'Unclaimed'}
                </div>
            </div>

            <div style={{ padding: '14px' }}>
                <h3 style={{
                    margin: '0 0 6px 0',
                    fontSize: '15px',
                    fontWeight: '700',
                    color: isDark ? '#fff' : '#111',
                }}>
                    {item.itemName}
                </h3>

                <p style={{
                    margin: '0 0 10px 0',
                    fontSize: '13px',
                    color: isDark ? '#aaa' : '#4b5563',
                    lineHeight: 1.4,
                }}>
                    {item.description}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <MapPin size={13} color={isDark ? '#888' : '#6b7280'} />
                    <span style={{ fontSize: '12px', color: isDark ? '#888' : '#6b7280' }}>
                        {item.locationFound}
                    </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={13} color={isDark ? '#888' : '#6b7280'} />
                    <span style={{ fontSize: '12px', color: isDark ? '#888' : '#6b7280' }}>
                        Found {item.dateFound}
                    </span>
                </div>
            </div>
        </div>
    );
}