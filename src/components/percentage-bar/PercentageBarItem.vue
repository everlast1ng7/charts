<script setup lang="ts">
    import type { IPercentageBar } from '@/static/percentage-bar/interfaces';
    import { MIN_COLOR, MID_COLOR, MAX_COLOR } from '@/static/percentage-bar/consts';
    import { computed } from 'vue';

    interface IProps {
        item: IPercentageBar;
    }

    const props = defineProps<IProps>();

    const MIN_THRESHOLD: number = props.item.minThreshold;
    const MAX_THRESHOLD: number = props.item.maxThreshold;

    const fillPercentage = computed<number>(() => {
        const value: number = props.item.maxValue;

        if (value <= MIN_THRESHOLD) {
            return 5;
        }

        if (value >= MAX_THRESHOLD) {
            return 100;
        }

        return 5 + ((value - MIN_THRESHOLD) / (MAX_THRESHOLD - MIN_THRESHOLD)) * 95;
    });

    const barGradient = computed<string>(() => {
        const percentage: number = fillPercentage.value;

        if (percentage <= 5) {
            return `${MIN_COLOR}`;
        } else if (percentage < 70) {
            return `linear-gradient(to top, ${MIN_COLOR}, ${MID_COLOR})`;
        } else {
            return `linear-gradient(to top, ${MIN_COLOR}, ${MID_COLOR}, ${MAX_COLOR})`;
        }
    });

    const textColor = computed<HTMLElement['style']['color']>(() => {
        const percentage: number = fillPercentage.value;
        if (percentage < 40) {
            return MIN_COLOR;
        } else if (percentage < 70) {
            return MID_COLOR;
        } else {
            return MAX_COLOR;
        }
    });
</script>

<template>
    <div class="bar-item">
        <p class="bar-item__max-value" :style="{ color: textColor }">{{ props.item.maxValue }}</p>
        <div class="bar">
            <div
                class="bar__fill"
                :style="{ height: fillPercentage + '%', background: barGradient }"
            ></div>
        </div>
        <p class="bar-item__title">{{ props.item.title }}</p>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .bar-item {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: rem(4px);

        &__max-value {
            text-align: center;
            font-weight: 500;
            @include adaptive-font(12, 10);
        }

        &__title {
            text-align: center;
            font-weight: 500;
            @include adaptive-font(16, 12);
            color: #e7e7e7;
            max-width: 7ch;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            margin: 0 auto;

            @include media-md {
                max-width: none;
                white-space: normal;
                overflow: visible;
            }
        }
    }

    .bar {
        height: 20px;
        width: 100%;
        background-color: #333333;
        overflow: hidden;
        position: relative;
        border-radius: 4px;

        @include media-md {
            height: 45px;
        }

        &__fill {
            position: absolute;
            bottom: 0;
            width: 100%;
            transition: height 0.3s ease;
            border-radius: 4px;
        }
    }
</style>
