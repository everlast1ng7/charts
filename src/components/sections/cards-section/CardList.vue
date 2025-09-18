<script setup lang="ts">
    import CardItem from '@/components/sections/cards-section/CardItem.vue';
    import type { TCardList } from '@/static/cards-section/types';

    const props = defineProps<{
        list: TCardList[];
    }>();
</script>

<template>
    <div class="card-list">
        <card-item
            v-for="item in props.list"
            :key="item.id"
            :title="item.title"
            :isUppercase="item.isUppercase"
        >
            <component :is="item.component" v-if="!Array.isArray(item.props)" v-bind="item.props">
            </component>
            <component :is="item.component" v-else :items="item.props"></component>
        </card-item>
    </div>
</template>

<style scoped lang="scss">
    @import '../../../assets/styles/index.scss';

    .card-list {
        display: flex;
        justify-content: center;
        align-items: stretch;
        gap: rem(16px);
        flex-wrap: wrap;

        @include media-md {
            gap: rem(12px);
            width: 100%;
            flex-direction: column;
        }
    }
</style>
