import type {
    ISeries,
    IColors,
    IFormatValue,
    ICategory,
    IMaxValue
} from '@/static/LineComponent.vue/interfaces';

export const series: ISeries[] = [
    { name: 'revenue', data: [300, 350, 380, 340, 330, 330, 300, 290, 270, 230] },
    { name: 'revenue', data: [200, 230, 250, 220, 240, 250, 180, null, null, null] },
    { name: 'revenue', data: [120, 150, 130, 160, 150, 130, 140, null, null, null] }
];

export const colors: IColors = {
    colors: ['#4CAF50', '#FFEB3B', '#2196F3']
};

export const formatValue: IFormatValue = {
    formatValue: 'K'
};

export const categories: ICategory = {
    categories: [
        '01/08 00:00',
        '01/08 12:00',
        '01/09 00:00',
        '01/09 12:00',
        '01/10 00:00',
        '01/10 12:00',
        '01/11 00:00',
        '01/11 12:00',
        '01/12 00:00',
        '01/12 12:00'
    ]
};

export const maxValue: IMaxValue = {
    maxValue: 400,
    tickAmount: 4
};
