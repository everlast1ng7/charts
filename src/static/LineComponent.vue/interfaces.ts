export interface ISeries {
    name: string;
    data: (number | null)[];
}

export interface IColors {
    colors: HTMLElement['style']['color'][];
}

export interface IFormatValue {
    formatValue: string;
}

export interface ICategory {
    categories: string[];
}

export interface IMaxValue {
    maxValue: number;
    tickAmount: number;
}
