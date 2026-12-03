import { Route } from '@angular/router';
import { AboutPage } from './pages/about/about-page';
import { CommunityPage } from './pages/community/community-page';
import { HomePage } from './pages/home/home-page';

export const appRoutes: Route[] = [
  { path: '', pathMatch: 'full', component: HomePage },
  { path: 'about', component: AboutPage },
  { path: 'community', component: CommunityPage },
  { path: '**', redirectTo: '' },
];
