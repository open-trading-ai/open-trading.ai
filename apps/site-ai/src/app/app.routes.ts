import { Route } from '@angular/router';
import { AboutPage } from './pages/about/about-page';
import { CommunityPage } from './pages/community/community-page';
import { HomePage } from './pages/home/home-page';

export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    component: HomePage,
    title: 'OpenTrading — Your markets. Your perspective.',
  },
  { path: 'about', component: AboutPage, title: 'Our approach — OpenTrading' },
  {
    path: 'community',
    component: CommunityPage,
    title: 'Community — OpenTrading',
  },
  { path: '**', redirectTo: '' },
];
