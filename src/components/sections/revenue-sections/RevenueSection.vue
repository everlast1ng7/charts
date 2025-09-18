<script setup lang="ts">
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import BarsComponent from '@/components/charts/BarsComponent.vue';
    import { series, colors, formatValue, categories, maxValue } from '@/static/barsComponent/list';
</script>

<template>
    <div class="revenue-section section_content_center">
        <div class="content_wrapper">
            <div class="revenue">
                <variant-title title="Revenue by days" position="center"></variant-title>
                <bars-component
                    :series="series"
                    :colors="colors"
                    :formatValue="formatValue"
                    :categories="categories"
                    :maxValue="maxValue"
                ></bars-component>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../../assets/styles/index.scss';

    .revenue {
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
