<script setup lang="ts">
    import { ref, onMounted } from 'vue';
    import ApexChart from 'vue3-apexcharts';
    import type { ApexOptions } from 'apexcharts';
    import type {
        ISeries,
        IColors,
        IFormatValue,
        ICategory,
        IMaxValue
    } from '@/static/LineComponent.vue/interfaces';
    import gsap from 'gsap';
    import type { ComponentPublicInstance } from 'vue';

    interface IProps {
        series: ISeries[];
        categories: ICategory;
        maxValue: IMaxValue;
        colors: IColors;
        formatValue: IFormatValue;
    }

    const props = defineProps<IProps>();

    const series = ref(props.series);

    const chartRef = ref<ComponentPublicInstance | null>(null);

    const chartOptions: ApexOptions = {
        chart: {
            type: 'line',
            zoom: {
                enabled: false
            },
            toolbar: {
                show: false
            },
            background: 'transparent'
        },
        colors: props.colors.colors,
        dataLabels: {
            enabled: false
        },
        stroke: {
            width: 1,
            curve: 'straight'
        },
        grid: {
            borderColor: '#4D4D4D',
            row: {
                colors: ['transparent'],
                opacity: 0.5
            },
            xaxis: {
                lines: {
                    show: true
                }
            },
            yaxis: {
                lines: {
                    show: true
                }
            }
        },
        xaxis: {
            categories: props.categories.categories,
            labels: {
                style: {
                    colors: '#E7E7E7',
                    fontSize: '12px'
                }
            },
            axisBorder: {
                color: '#4D4D4D'
            },
            axisTicks: {
                color: '#4D4D4D'
            }
        },
        yaxis: {
            min: 0,
            max: props.maxValue.maxValue,
            tickAmount: props.maxValue.tickAmount,
            labels: {
                formatter: function (val) {
                    return val + props.formatValue.formatValue;
                },
                style: {
                    colors: '#E7E7E7',
                    fontSize: '12px'
                }
            }
        },
        legend: {
            position: 'bottom',
            horizontalAlign: 'left',
            offsetX: 20,
            labels: {
                colors: '#E7E7E7'
            }
        },
        markers: {
            size: 2,
            strokeWidth: 0
        },
        tooltip: {
            enabled: false
        }
    };

    onMounted(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    const svgEl = chartRef.value?.$el;
                    if (svgEl) {
                        const lines = svgEl.querySelectorAll('.apexcharts-series .apexcharts-line');
                        lines.forEach((path: any) => {
                            const len = path.getTotalLength();
                            path.style.strokeDasharray = len;
                            path.style.strokeDashoffset = len;
                        });
                        gsap.to(lines, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out' });
                        const pts = svgEl.querySelectorAll('.apexcharts-series .apexcharts-marker');
                        gsap.from(pts, {
                            scale: 0,
                            transformOrigin: 'center center',
                            stagger: 0.1,
                            duration: 0.5,
                            ease: 'back.out(1.7)'
                        });
                    }
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        const container = document.querySelector('.line-chart');
        container && observer.observe(container);
    });
</script>

<template>
    <div class="line-chart" ref="chartContainer">
        <div class="chart-scroll">
            <ApexChart
                ref="chartRef"
                type="line"
                height="200"
                width="100%"
                :options="chartOptions"
                :series="series"
            />
        </div>
    </div>
</template>

<style scoped lang="scss">
    .line-chart {
        width: 100%;
        margin: 0 auto;
        background-color: transparent;
        border-radius: 8px;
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
