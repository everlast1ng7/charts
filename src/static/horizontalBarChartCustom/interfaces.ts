export interface IPlatformData {
    id: number;
    platform: string;
    value: number;
    formattedValue: string;
}

export interface IHorizontalBarChartCustom {
    bars: IPlatformData[];
    maxValue: number;
    mediumThreshold: number;
    highThreshold: number;
    xLabels?: string[];
}
