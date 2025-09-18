<script setup lang="ts">
    import PercentageBarItem from '@/components/percentage-bar/PercentageBarItem.vue';
    import type { IPercentageBar } from '@/static/percentage-bar/interfaces';

    interface IProps {
        items: IPercentageBar[];
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="bar-list">
        <percentage-bar-item
            v-for="item in props.items"
            :key="item.id"
            :item="item"
        ></percentage-bar-item>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .bar-list {
        display: flex;
        justify-content: space-between;
        align-items: stretch;
        gap: rem(12px);
    }
</style>
