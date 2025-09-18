<script setup lang="ts">
    import type { IMainLogoParams } from '@/static/logo/interfaces';

    const props = withDefaults(defineProps<IMainLogoParams>(), {
        width: '100px',
        height: '30px',
        mobileWidth: '76px',
        mobileHeight: '22px',
        color: '#E7E7E7'
    });
</script>

<template>
    <svg
        class="icon-logo"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 30"
        fill="currentColor"
    >
        <circle cx="25" cy="15" r="10" fill="currentColor" />

        <rect x="55" y="5" width="20" height="20" rx="3" fill="currentColor" />
    </svg>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .icon-logo {
        width: v-bind('props.width');
        height: v-bind('props.height');
        color: v-bind('props.color');
    }
</style>
