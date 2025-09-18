export interface IData  {
    id?: number;
    team?: string;
    quantity?: string | number;
    revenue?: string | number;
    buyer?: string;
    [key: string]: any;
}

export interface IColumn {
    key: string;
    title: string;
}

export interface ITable {
    columns: IColumn[];
    data: IData[];
    title?: string;
}
