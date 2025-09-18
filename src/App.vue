<script setup lang="ts">
    import HeaderBlock from '@/components/header/HeaderBlock.vue';
    import { onMounted } from 'vue';
    import gsap from 'gsap';

    onMounted(() => {
        const animateBackgroundImages = () => {
            const selectors = ['.header', '.teams-section', '.cards-section', 'body'];

            const createFloatingAnimation = (element: string) => {
                const parent = document.querySelector<HTMLElement>(element);
                if (!parent) return;

                const pseudoStyle = window.getComputedStyle(
                    parent,
                    element === 'body' ? '::before' : '::after'
                );
                if (pseudoStyle.content === 'none') return;

                parent.style.setProperty('--float-y', '0px');

                const duration = 3 + Math.random() * 2;
                const delay = Math.random() * 0.3;

                gsap.to(parent, {
                    '--float-y': '20px',
                    duration: duration,
                    ease: 'sine.inOut',
                    yoyo: true,
                    repeat: -1,
                    delay: delay
                });
            };

            selectors.forEach(createFloatingAnimation);
        };

        animateBackgroundImages();
    });
</script>

<template>
    <div class="app">
        <header-block></header-block>
        <router-view></router-view>
    </div>
</template>

<style lang="scss">
    .header::before,
    .teams-section::after,
    .cards-section::after,
    body::before {
        transform: translateY(var(--float-y, 0));
    }
</style>
