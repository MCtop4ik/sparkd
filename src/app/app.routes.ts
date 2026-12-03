import { Routes } from '@angular/router';
import { Portfolio } from './portfolio/portfolio';
import { Home } from './home/home';
import { Gitcode } from './gitcode/gitcode';
import { HomeOfficial } from './home-official/home-official';
import { Blog } from './blog/blog';

export const routes: Routes = [
    {
        path: "home",
        component: Home,
        title: 'Home',
    },
    {
        path: "portfolio",
        component: Portfolio,
        title: 'Senya`s portfolio',
    },
    {
        path: "gitcode",
        component: Gitcode,
        title: 'GIT code spec',
    },
    {
        path: "ofhome",
        component: HomeOfficial,
        title: 'GIT code spec',
    },
    {
        path: "blog",
        component: Blog,
        title: 'My blog',
    }
];
