<script setup lang="ts">
    import { ref, reactive } from 'vue';
    import ApexChart from 'vue3-apexcharts';
    import type { ApexOptions } from 'apexcharts';
    import type {
        ISeries,
        IColors,
        IFormatValue,
        ICategory,
        IMaxValue
    } from '@/static/barsComponent/interfaces';

    interface IProps {
        series: ISeries[];
        colors: IColors;
        formatValue: IFormatValue;
        categories: ICategory;
        maxValue: IMaxValue;
    }

    const props = defineProps<IProps>();

    const series = ref(props.series);

    const chartOptions = reactive<ApexOptions>({
        chart: {
            type: 'bar',
            background: 'transparent',
            toolbar: {
                show: false
            }
        },
        plotOptions: {
            bar: {
                horizontal: false,
                columnWidth: '70%',
                dataLabels: {
                    position: 'top'
                }
            }
        },
        dataLabels: {
            enabled: true,
            formatter: function (val) {
                return val ? val + props.formatValue.formatValue : '';
            },
            offsetY: -20,
            style: {
                fontSize: '12px',
                colors: ['#E7E7E7']
            }
        },
        stroke: {
            show: false
        },
        grid: {
            borderColor: '#4D4D4D',
            row: {
                colors: ['transparent']
            }
        },
        xaxis: {
            categories: props.categories.categories,
            labels: {
                show: false
            },
            axisBorder: {
                show: false
            },
            axisTicks: {
                show: false
            }
        },
        yaxis: {
            labels: {
                formatter: function (val) {
                    return val + props.formatValue.formatValue;
                },
                style: {
                    colors: '#E7E7E7',
                    fontSize: '12px'
                }
            },
            min: 0,
            max: props.maxValue.maxValue,
            tickAmount: props.maxValue.tickAmount
        },
        colors: props.colors.colors,
        fill: {
            opacity: 1
        },
        legend: {
            show: false
        },
        tooltip: {
            enabled: false
        }
    });
</script>

<template>
    <div class="bar-chart" ref="containerRef">
        <div class="chart-scroll">
            <ApexChart
                ref="chartRef"
                type="bar"
                height="135"
                width="100%"
                :options="chartOptions"
                :series="series"
            />
        </div>
    </div>
</template>

<style scoped lang="scss">
    .bar-chart {
        width: 100%;
        margin: 0 auto;
        background-color: transparent;
        overflow-x: auto;
        overflow-y: hidden;
        &::-webkit-scrollbar {
            display: none;
        }
    }
    .chart-scroll {
        min-width: 560px;
    }
</style>
