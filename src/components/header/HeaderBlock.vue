<script setup lang="ts">
    import MainLogo from '@/components/UI/MainLogo.vue';
</script>

<template>
    <div class="header-section section_content_center">
        <div class="content_wrapper">
            <div class="header">
                <main-logo></main-logo>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .header-section {
        background-color: transparent;
        padding-top: rem(48px);
        padding-bottom: rem(48px);

        @include media-md {
            padding-top: rem(20px);
            padding-bottom: rem(32px);
        }
    }

    .header {
        position: relative;
        &::before {
            content: '';
            position: absolute;
            top: -8vw;
            left: -12vw;
            width: 60vw;
            max-width: 750px;
            height: auto;
            aspect-ratio: 750 / 620;
            background-image: url('../../assets/img/img-left-up.webp');
            background-size: 100% 100%;
            background-repeat: no-repeat;
            z-index: -1;

            @include media-md {
                top: -7vw;
                left: -14vw;
                width: 70vw;
            }

            @include media-sm {
                top: -10vw;
                left: -21vw;
                width: 80vw;
            }
        }
    }
</style>
