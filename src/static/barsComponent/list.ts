import type {
    ISeries,
    IColors,
    IFormatValue,
    ICategory,
    IMaxValue
} from '@/static/barsComponent/interfaces';

export const series: ISeries[] = [
    { data: [227, 385, 385, 385, null] }, //желтый
    { data: [null, null, 241, 241, 241] }, //зеленый
    { data: [null, 144, 144, null, 144] } //синий
];

export const colors: IColors = {
    colors: ['#C6A719', '#609D58', '#7097D0']
};

export const formatValue: IFormatValue = {
    formatValue: 'K'
};

export const categories: ICategory = {
    categories: ['Первая', 'Вторая', 'Третья', 'Четвертая', 'Пятая']
};

export const maxValue: IMaxValue = {
    maxValue: 400,
    tickAmount: 4
};
