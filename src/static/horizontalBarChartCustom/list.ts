import { ref } from 'vue';
import { IPlatformData } from '@/static/horizontalBarChartCustom/interfaces';

export const platformData = ref<IPlatformData[]>([
    {
        id: 1,
        platform: 'Team',
        value: 561000,
        formattedValue: '561K'
    },
    {
        id: 2,
        platform: 'Team',
        value: 211000,
        formattedValue: '211K'
    },
    {
        id: 3,
        platform: 'Team',
        value: 1780000,
        formattedValue: '1.78M'
    },
]);

export const xLabels: string[] = ['0', '500K', '1M', '1.5M', '2M'];
