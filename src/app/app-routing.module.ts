import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PostCustomerComponent } from './components/post-customer/post-customer.component';
import { GetAllCustomerComponent } from './components/get-all-customer/get-all-customer.component';
import { UpdateCustomerComponent } from './components/update-customer/update-customer.component';
import { HomePageComponent } from './home-page/home-page.component';


const routes: Routes = [
  {path:"",component:HomePageComponent},
  {path:"customer",component:PostCustomerComponent},
  {path:"customers",component:GetAllCustomerComponent},
  {path:"customers/:id",component:UpdateCustomerComponent},
 

  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
