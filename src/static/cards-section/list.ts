import type { TCardList } from '@/static/cards-section/types';
import NumberComponent from '@/components/number/NumberComponent.vue';
import PercentageBarList from '@/components/percentage-bar/PercentageBarList.vue';

export const cardListRow: TCardList[] = [
    {
        id: 1,
        title: 'Profit',
        component: NumberComponent,
        props: { title: '1.12M', color: '#E8B832' }
    },
    {
        id: 2,
        title: 'Profit',
        component: NumberComponent,
        props: { title: '79%', color: '#E8B832' }
    },
    {
        id: 3,
        title: 'Revenue',
        component: NumberComponent,
        props: { title: '2.55M', color: '#1C62C7' }
    },
    {
        id: 4,
        title: 'AVG Profit',
        isUppercase: true,
        component: NumberComponent,
        props: { title: '160K', color: '#E8B832' }
    },
    {
        id: 5,
        title: 'Today',
        component: PercentageBarList,
        props: [
            { id: 1, title: 'name', maxValue: 226744, minThreshold: 0, maxThreshold: 300000 },
            { id: 2, title: 'name', maxValue: 134658, minThreshold: 0, maxThreshold: 300000 },
            { id: 3, title: 'name', maxValue: 1564, minThreshold: 0, maxThreshold: 300000 }
        ]
    },
    {
        id: 6,
        title: 'AVG Revenue',
        isUppercase: true,
        component: NumberComponent,
        props: { title: '365K', color: '#1C62C7' }
    },
    {
        id: 7,
        title: 'AVG',
        component: NumberComponent,
        props: { title: '23100', color: '#1C62C7' }
    }
];
