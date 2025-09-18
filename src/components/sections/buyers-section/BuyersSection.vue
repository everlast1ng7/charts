<script setup lang="ts">
    import TableComponent from '@/components/table/TableComponent.vue';
    import { columns, data } from '@/static/buyers-section/list';
</script>

<template>
    <div class="buyers-section section_content_center">
        <div class="content_wrapper">
            <div class="buyers">
                <table-component :columns="columns" :data="data" title="Buyers"></table-component>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../../assets/styles/index.scss';

    .buyers-section {
        background-color: transparent;
        padding-bottom: rem(48px);

        @include media-md {
            padding-bottom: rem(32px);
        }
    }
</style>
