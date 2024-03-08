import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SutypesComponent } from "./pages/sutypes/sutypes.component";
import { CategoriesComponent } from './pages/categories/categories.component';
import { TypesComponent } from './pages/types/types.component';
import { ProductComponent } from './pages/product/product.component';

const routes: Routes = [
    { path: 'subtypes', component: SutypesComponent },
    { path: 'categories', component: CategoriesComponent },
    { path: 'types', component: TypesComponent },
    { path: 'product', component: ProductComponent },
    { path: '**', redirectTo: 'product' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
