import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Main } from './layouts/main/main';

/**
 * Defines application routes for the CCA public website.
 *
 * All public-facing feature modules are lazy-loaded
 * within the shared Main layout.
 */
const routes: Routes = [
  {
    path: '',
    component: Main,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadChildren: () => import('./features/home/home-module').then((m) => m.HomeModule),
      },
      {
        path: 'about',
        loadChildren: () => import('./features/about/about-module').then((m) => m.AboutModule),
      },
      {
        path: 'services',
        loadChildren: () =>
          import('./features/services/services-module').then((m) => m.ServicesModule),
      },
      {
        path: 'sectors',
        loadChildren: () =>
          import('./features/sectors/sectors-module').then((m) => m.SectorsModule),
      },
      {
        path: 'team',
        loadChildren: () => import('./features/team/team-module').then((m) => m.TeamModule),
      },
      {
        path: 'contact',
        loadChildren: () =>
          import('./features/contact/contact-module').then((m) => m.ContactModule),
      },
    ],
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled',
      anchorScrolling: 'enabled',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
