import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SectorsPage } from './pages/sectors-page/sectors-page';
import { SectorsRoutingModule } from './sectors-routing-module';

/** Feature module for the CCA client sectors page. */
@NgModule({
  declarations: [SectorsPage],
  imports: [CommonModule, RouterModule, SectorsRoutingModule],
})
export class SectorsModule {}
