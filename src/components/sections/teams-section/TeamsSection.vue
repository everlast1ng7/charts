<script setup lang="ts">
    import TableComponent from '@/components/table/TableComponent.vue';
    import { columns, data } from '@/static/teams-section/list';
</script>

<template>
    <div class="teams-section section_content_center">
        <div class="content_wrapper">
            <div class="teams">
                <table-component :columns="columns" :data="data" title="Teams"></table-component>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../../assets/styles/index.scss';

    .teams-section {
        background-color: transparent;
        padding-bottom: rem(48px);
        position: relative;
        &::after {
            content: '';
            position: absolute;
            top: -6vw;
            right: 0vw;
            width: 60vw;
            max-width: 870px;
            height: auto;
            aspect-ratio: 870 / 950;
            background-image: url('../../../assets/img/img-right-up.webp');
            background-size: 100% 100%;
            background-repeat: no-repeat;
            z-index: -1;

            @include media-md {
                top: -1vw;
                right: -14vw;
                width: 70vw;
            }

            @include media-sm {
                top: 2vw;
                right: -18vw;
                width: 80vw;
            }
        }

        @include media-md {
            padding-bottom: rem(32px);
        }
    }
</style>
