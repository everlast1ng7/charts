<script setup lang="ts">
    import type { ITitle } from '@/static/title/interfaces';

    const props = withDefaults(defineProps<ITitle>(), {
        color: '#E7E7E7',
        position: 'left'
    });
</script>

<template>
    <p :class="['title', `title--color`, `title--position`]">
        {{ props.title }}
    </p>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .title {
        @include adaptive-font(24, 16);
        font-weight: 700;

        &--color {
            color: v-bind('props.color');
        }

        &--position {
            text-align: v-bind('props.position');
        }
    }
</style>
