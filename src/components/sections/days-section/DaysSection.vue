<script setup lang="ts">
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import LineComponent from '@/components/charts/LineComponent.vue';
    import {
        series,
        categories,
        maxValue,
        colors,
        formatValue
    } from '@/static/LineComponent.vue/list';
</script>

<template>
    <div class="days-section section_content_center">
        <div class="content_wrapper">
            <div class="days">
                <variant-title title="Days graph" position="center"></variant-title>
                <line-component
                    :series="series"
                    :categories="categories"
                    :max-value="maxValue"
                    :colors="colors"
                    :format-value="formatValue"
                ></line-component>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../../assets/styles/index.scss';

    .days-section {
        padding-top: rem(48px);
        padding-bottom: rem(48px);

        @include media-md {
            padding-top: rem(32px);
            padding-bottom: rem(32px);
        }
    }

    .days {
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
