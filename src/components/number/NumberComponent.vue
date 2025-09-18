<script setup lang="ts">
    import type { INumber } from '@/static/number/interfaces';

    const props = defineProps<INumber>();
</script>

<template>
    <p class="number">{{ props.title }}</p>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .number {
        color: v-bind('props.color');
        @include adaptive-font(52, 38);
        font-weight: 600;
        text-align: center;
    }
</style>
