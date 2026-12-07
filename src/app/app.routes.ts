import { Routes } from '@angular/router';
import { DistractionHolder } from './components';
import { Zoo } from './components';
import { HomePage } from './components';

export const routes: Routes = [
    {
        path: '',
        component: HomePage,
        title: 'Angular demo'
    },
    {
        path: 'distraction',
        component: DistractionHolder,
        title: 'Distraction'
    },
    {
        path: 'zoo',
        component: Zoo,
        title: 'Zoo'
    }
];
