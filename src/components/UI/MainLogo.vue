<script setup lang="ts">
    import IconLogo from '@/components/icons/IconLogo.vue';
    import { Paths } from '@/router/routes';
</script>

<template>
    <RouterLink :to="Paths.root" class="logo">
        <icon-logo></icon-logo>
    </RouterLink>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .logo {
        outline: none;
    }
</style>
