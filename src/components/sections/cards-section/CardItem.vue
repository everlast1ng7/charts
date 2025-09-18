<script setup lang="ts">
    import type { ICard } from '@/static/cards-section/interfaces';

    const props = withDefaults(defineProps<ICard>(), {
        isUppercase: false
    });
</script>

<template>
    <div class="card-item">
        <p class="card-item__title" :style="{ textTransform: isUppercase ? 'uppercase' : 'none' }">
            {{ props.title }}
        </p>
        <div class="card-item__content">
            <slot></slot>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../../assets/styles/index.scss';

    .card-item {
        padding: rem(20px) rem(28px);
        width: fit-content;
        max-width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        gap: rem(24px);
        border-radius: 8px;
        border: 1px solid #4d4d4d;
        background: #222;

        @include media-md {
            gap: rem(16px);
            width: 100%;
        }

        &__title {
            color: #e7e7e7;
            @include adaptive-font(18, 12);
            font-weight: 700;
            text-align: center;
            word-wrap: break-word;
            overflow-wrap: break-word;
            word-break: break-word;
            max-width: 100%;
        }
    }
</style>
