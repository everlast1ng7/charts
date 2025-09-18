import { createRouter, createWebHistory } from 'vue-router';
import { Paths } from './routes';
import type { Component } from 'vue';
import MainView from '@/views/mainView/MainView.vue';

interface IRoute {
    path: string;
    component: Component;
    name: string
}

const routes:IRoute[] = [
    {
        path: Paths.root,
        component: MainView,
        name: 'MainView'
    }
];

const router = createRouter({
    routes,
    history: createWebHistory(import.meta.env.VITE_BASE_URL),
    scrollBehavior() {
        return { top: 0 };
    }
});

export default router;
