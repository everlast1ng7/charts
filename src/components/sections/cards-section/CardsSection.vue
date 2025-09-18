<script setup lang="ts">
    import { cardListRow } from '@/static/cards-section/list';
    import CardList from '@/components/sections/cards-section/CardList.vue';
</script>

<template>
    <div class="cards-section section_content_center">
        <div class="content_wrapper">
            <div class="cards">
                <card-list :list="cardListRow"></card-list>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../../assets/styles/index.scss';

    .cards-section {
        margin-top: rem(48px);
        margin-bottom: rem(48px);
        background-color: transparent;
        position: relative;
        &::after {
            content: '';
            position: absolute;
            top: -13vw;
            right: 0vw;
            width: 20vw;
            max-width: 858px;
            height: auto;
            aspect-ratio: 258 / 612;
            background-image: url('../../../assets/img/img-right-down.webp');
            background-size: 100% 100%;
            background-repeat: no-repeat;
            z-index: -1;

            @include media-md {
                top: -11vw;
                right: -14vw;
                width: 70vw;
            }

            @include media-sm {
                top: 2vw;
                right: -18vw;
                width: 80vw;
            }

            @include media-md {
                margin-top: rem(32px);
                margin-bottom: rem(32px);
            }
        }
    }
</style>
