import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SectorsPage } from './pages/sectors-page/sectors-page';

/** Routes for the Who We Serve feature. */
const routes: Routes = [
  {
    path: '',
    component: SectorsPage,
    title: 'Who We Serve | Corporate Communication Advisory',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SectorsRoutingModule {}
