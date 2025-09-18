<script setup lang="ts">
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import HorizontalBarChartCustom from '@/components/charts/HorizontalBarChartCustom.vue';
    import { platformData } from '@/static/horizontalBarChartCustom/list';
    import {
        maxChartValue,
        mediumThreshold,
        highThreshold
    } from '@/static/horizontalBarChartCustom/consts';
    import { xLabels } from '@/static/horizontalBarChartCustom/list';
</script>

<template>
    <div class="platforms-section section_content_center">
        <div class="content_wrapper">
            <div class="platforms">
                <variant-title title="Platforms" position="center">Platforms</variant-title>
                <horizontal-bar-chart-custom
                    :bars="platformData"
                    :max-value="maxChartValue"
                    :medium-threshold="mediumThreshold"
                    :high-threshold="highThreshold"
                    :x-labels="xLabels"
                />
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../../assets/styles/index.scss';

    .platforms {
        padding: rem(20px);
        border-radius: 16px;
        border: 1px solid #4d4d4d;
        background: #222;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: rem(48px);

        @include media-md {
            gap: rem(24px);
            padding: rem(8px);
        }
    }
</style>
