<script setup lang="ts">
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import type { ITable } from '@/static/table/interfaces';

    const props = withDefaults(defineProps<ITable>(), {
        title: ''
    });
</script>

<template>
    <div class="table-container">
        <variant-title class="table-title" v-if="props.title" :title="props.title" />
        <div class="table-wrapper">
            <table class="table">
                <thead>
                    <tr>
                        <th v-for="col in props.columns" :key="col.key">
                            {{ col.title }}
                        </th>
                    </tr>
                </thead>
                <tbody class="scrollable-body">
                    <tr v-for="row in props.data" :key="row.id">
                        <td v-for="col in props.columns" :key="col.key">
                            {{ row[col.key] }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .table-wrapper {
        position: relative;
        overflow: hidden;
        border-radius: 16px;
        border: 1px solid #4d4d4d;
    }

    .table-title {
        margin-bottom: rem(16px);

        @include media-md {
            margin-bottom: rem(12px);
        }
    }

    .table {
        width: 100%;
        border-radius: 16px;
        border-collapse: separate;
        border-spacing: 0;
        overflow: hidden;
        border: none;
    }

    .scrollable-body {
        display: block;
        max-height: calc(43px * 6);
        overflow-y: auto;
        scrollbar-width: none;

        @include media-md {
            max-height: calc(37px * 6);
        }

        &::-webkit-scrollbar {
            display: none;
        }

        -ms-overflow-style: none;
    }

    td {
        padding: rem(12px) rem(16px);
        text-align: left;
        color: #e7e7e7;
        @include adaptive-font(16, 10);
        font-weight: 500;

        @include media-md {
            padding: rem(12px);
        }
    }

    thead {
        display: table;
        width: 100%;
        table-layout: fixed;
    }

    thead tr {
        display: table;
        width: 100%;
        table-layout: fixed;
    }

    .scrollable-body tr {
        display: table;
        width: 100%;
        table-layout: fixed;
        transition:
            background-color 0.3s ease,
            box-shadow 0.3s ease;
        position: relative;

        &:hover {
            background-color: #141414;
            box-shadow: 0px 0px 12px 0px rgba(251, 144, 6, 0.5);
            position: relative;
            z-index: 1;
        }
    }

    th {
        padding: rem(16px);
        background-color: #4d4d4d;
        font-weight: 700;
        color: #e7e7e7;
        @include adaptive-font(16, 10);
        text-align: left;

        @include media-md {
            padding: rem(16px) rem(12px);
        }
    }

    th,
    td {
        border-bottom: 1px solid #4d4d4d;
        border-right: 1px solid #4d4d4d;

        &:last-child {
            border-right: none;
        }
    }

    tr:nth-child(2n - 1) {
        background-color: #292929;
    }

    tr:nth-child(2n) {
        background-color: #222;
    }

    tr:last-child td {
        border-bottom: none;
    }
</style>
