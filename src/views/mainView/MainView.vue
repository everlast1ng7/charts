<script setup lang="ts">
    import TeamsSection from '@/components/sections/teams-section/TeamsSection.vue';
    import BuyersSection from '@/components/sections/buyers-section/BuyersSection.vue';
    import CardsSection from '@/components/sections/cards-section/CardsSection.vue';
    import PlatformsSection from '@/components/sections/platforms-section/PlatformsSection.vue';
    import RevenueSection from '@/components/sections/revenue-sections/RevenueSection.vue';
    import DaysSection from '@/components/sections/days-section/DaysSection.vue';
</script>

<template>
    <div class="main-page">
        <teams-section></teams-section>
        <buyers-section></buyers-section>
        <platforms-section></platforms-section>
        <cards-section></cards-section>
        <revenue-section></revenue-section>
        <days-section></days-section>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';
</style>
