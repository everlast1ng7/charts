<script setup lang="ts">
    import { computed, ref, onMounted } from 'vue';
    import gsap from 'gsap';
    import ScrollTrigger from 'gsap/ScrollTrigger';
    import type { IHorizontalBarChartCustom } from '@/static/horizontalBarChartCustom/interfaces';
    import type { BarColor } from '@/static/horizontalBarChartCustom/types';

    gsap.registerPlugin(ScrollTrigger);

    const props = defineProps<IHorizontalBarChartCustom>();

    const chartRef = ref<HTMLElement | null>(null);
    const barRefs = ref<HTMLElement[]>([]);

    const maxBarValue = computed<number>(() => {
        return props.maxValue;
    });

    const calculateBarWidth = (value: number): number => {
        return (value / maxBarValue.value) * 100;
    };

    const getBarColorClass = (value: number): BarColor => {
        const percentage: number = (value / maxBarValue.value) * 100;
        const mediumThreshold: number = props.mediumThreshold;
        const highThreshold: number = props.highThreshold;

        if (percentage >= highThreshold) {
            return 'bar-high';
        } else if (percentage >= mediumThreshold) {
            return 'bar-medium';
        } else {
            return 'bar-low';
        }
    };

    const setBarRef = (el: HTMLElement | null, index: number) => {
        if (el) barRefs.value[index] = el;
    };

    onMounted(() => {
        if (barRefs.value.length) {
            barRefs.value.forEach((bar) => {
                gsap.set(bar, { width: 0 });
            });

            barRefs.value.forEach((bar, index) => {
                gsap.to(bar, {
                    width: `${calculateBarWidth(props.bars[index].value)}%`,
                    duration: 0.8,
                    delay: index * 0.15,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: chartRef.value,
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    }
                });
            });
        }
    });
</script>

<template>
    <div class="horizontal-bar-chart" ref="chartRef">
        <div class="bars-container">
            <div v-for="(bar, index) in props.bars" :key="bar.id" class="bar-row">
                <div class="y-label">{{ bar.platform }}</div>
                <div class="bar-wrapper">
                    <div
                        class="bar"
                        :class="getBarColorClass(bar.value)"
                        :ref="(el) => setBarRef(el as HTMLElement, index)"
                    ></div>
                    <div class="bar-value">{{ bar.formattedValue }}</div>
                </div>
            </div>
        </div>
        <div class="x-axis">
            <div class="x-label" v-for="label in props.xLabels" :key="label">{{ label }}</div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .horizontal-bar-chart {
        width: 100%;
        position: relative;
        padding-bottom: rem(24px);
        overflow: hidden;
    }

    .x-axis {
        display: flex;
        justify-content: space-between;
        padding: 0 rem(4px);
        position: absolute;
        bottom: 0;
        left: rem(70px);
        right: rem(60px);
        width: calc(100% - 130px);

        @media (max-width: 640px) {
            left: rem(60px);
            right: rem(50px);
            width: calc(100% - 110px);
        }

        @media (max-width: 480px) {
            left: rem(50px);
            right: rem(50px);
            width: calc(100% - 100px);
        }

        @media (max-width: 360px) {
            left: rem(40px);
            right: rem(45px);
            width: calc(100% - 85px);
        }
    }

    .x-label {
        @include adaptive-font(24, 8);
        color: #e7e7e7;
        flex: 1;
        text-align: center;

        &:first-child {
            text-align: left;
        }

        &:last-child {
            text-align: right;
        }
    }

    .bars-container {
        position: relative;
        z-index: 2;
        margin-bottom: rem(16px);

        @include media-md {
            margin-bottom: rem(12px);
        }
    }

    .bar-row {
        display: flex;
        align-items: center;
        position: relative;
        height: 32px;
    }

    .y-label {
        width: 70px;
        @include adaptive-font(20, 10);
        font-weight: 500;
        color: #e7e7e7;
        padding-right: rem(28px);
        text-align: right;
        flex-shrink: 0;

        @include media-md {
            padding-right: rem(12px);
        }
    }

    .bar-wrapper {
        flex: 1;
        position: relative;
        height: 32px;
        display: flex;
        align-items: center;

        @media (max-width: 640px) {
            margin-right: 50px;
        }

        @media (max-width: 360px) {
            margin-right: 45px;
        }
    }

    .bar {
        height: 100%;
        border-radius: 2px;
        transition: width 0.5s ease;
        min-width: 6px;
        border: none;
        transition: filter 0.3s ease;

        &:hover {
            filter: brightness(1.2);
        }

        &.bar-low {
            background: linear-gradient(
                90deg,
                rgba(120, 214, 109, 0.5) 0%,
                rgba(146, 214, 103, 0.5) 100%
            );
            position: relative;

            &::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                border-radius: 2px;
                padding: 2px;
                background: linear-gradient(
                    90deg,
                    rgba(120, 214, 109, 1) 0%,
                    rgba(146, 214, 103, 1) 100%
                );
                mask:
                    linear-gradient(#fff 0 0) content-box,
                    linear-gradient(#fff 0 0);
                -webkit-mask:
                    linear-gradient(#fff 0 0) content-box,
                    linear-gradient(#fff 0 0);
                mask-composite: exclude;
                -webkit-mask-composite: xor;
                pointer-events: none;
            }
        }

        &.bar-medium {
            background: linear-gradient(
                90deg,
                rgba(120, 214, 109, 0.5) 0%,
                rgba(230, 216, 85, 0.5) 100%
            );
            position: relative;

            &::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                border-radius: 2px;
                padding: 2px;
                background: linear-gradient(
                    90deg,
                    rgba(120, 214, 109, 1) 0%,
                    rgba(230, 216, 85, 1) 100%
                );
                mask:
                    linear-gradient(#fff 0 0) content-box,
                    linear-gradient(#fff 0 0);
                -webkit-mask:
                    linear-gradient(#fff 0 0) content-box,
                    linear-gradient(#fff 0 0);
                mask-composite: exclude;
                -webkit-mask-composite: xor;
                pointer-events: none;
            }
        }

        &.bar-high {
            background: linear-gradient(
                90deg,
                rgba(120, 214, 109, 0.5) 0%,
                rgba(230, 216, 85, 0.5) 50%,
                rgba(222, 38, 61, 0.5) 100%
            );
            position: relative;

            &::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                border-radius: 2px;
                padding: 2px;
                background: linear-gradient(
                    90deg,
                    rgba(120, 214, 109, 1) 0%,
                    rgba(230, 216, 85, 1) 50%,
                    rgba(222, 38, 61, 1) 100%
                );
                mask:
                    linear-gradient(#fff 0 0) content-box,
                    linear-gradient(#fff 0 0);
                -webkit-mask:
                    linear-gradient(#fff 0 0) content-box,
                    linear-gradient(#fff 0 0);
                mask-composite: exclude;
                -webkit-mask-composite: xor;
                pointer-events: none;
            }
        }
    }

    .bar-value {
        margin-left: rem(10px);
        @include adaptive-font(14, 8);
        font-weight: 500;
        color: #e7e7e7;
        white-space: nowrap;
    }
</style>
