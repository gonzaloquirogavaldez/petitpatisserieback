import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './component/pages/home/home.component';
import { CartPageComponent } from './component/pages/cart-page/cart-page.component';
import { ConsumptionComponent } from './component/pages/consumption/consumption.component';
import { GiftsComponent } from './component/pages/gifts/gifts.component';
import { BookingsComponent } from './component/pages/bookings/bookings.component';
import { ContactComponent } from './component/pages/contact/contact.component';
import { ValidarTokenGuard } from './guards/validar-token.guard';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'search/:searchTerm', component: HomeComponent },
  { path: 'category/:tag', component: HomeComponent },
  { path: 'food/:id', component: HomeComponent },
  { path: 'consumption', component: ConsumptionComponent },
  { path: 'gifts', component: GiftsComponent },
  { path: 'bookings', component: BookingsComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'account', loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule) },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule),
    canActivate: [ValidarTokenGuard],
    canLoad: [ValidarTokenGuard]
  },
  { path: 'cart-page', component: CartPageComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
