import type { Component } from 'vue';
import type { INumber } from '@/static/number/interfaces';
import type { IPercentageBar } from '@/static/percentage-bar/interfaces';

type TNumberList = {
    id: number;
    title: string;
    isUppercase?: boolean;
    component: Component;
    props: INumber;
};

type TPercentageBarList = {
    id: number;
    title: string;
    isUppercase?: boolean;
    component: Component | Component[];
    props: IPercentageBar | IPercentageBar[];
};

export type TCardList = TNumberList | TPercentageBarList;
