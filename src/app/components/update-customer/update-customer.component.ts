import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';

import { CustomerService } from 'src/app/service/customer.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-update-customer',
  templateUrl: './update-customer.component.html',
  styleUrls: ['./update-customer.component.css']
})
export class UpdateCustomerComponent implements OnInit {

  UpdataComponentForm!:FormGroup;
  id:number = this.activatedRoute.snapshot.params["id"];
  constructor(private customerserive : CustomerService,private activatedRoute : ActivatedRoute,private fb:FormBuilder,private router : Router) { }

  ngOnInit(): void {

    this.UpdataComponentForm=this.fb.group({
      name:[null,[Validators.required]],
      email:[null,[Validators.required,Validators.email]],
      phone:[null,[Validators.required]],
      address:[null,Validators.required]
      
    })

    this.getCustomerById();
  }

   getCustomerById(){

      this.customerserive.getCustomerById(this.id).subscribe((res)=>{
        console.log(res);
        this.UpdataComponentForm.patchValue(res);
        
        
        
      })
   }


   updateCustomer(){


    if (this.UpdataComponentForm.invalid) {
    
          let errorMessage = '';
    
          if (this.UpdataComponentForm.get('name')?.invalid) {
            errorMessage += 'please enter the updated name<br>';
          }
    
          if (this.UpdataComponentForm.get('email')?.invalid) {
            errorMessage += 'Please enter new a valid Email<br>';
          }
    
          if (this.UpdataComponentForm.get('phone')?.invalid) {
            errorMessage += 'Phone Number must be exactly 10 digits<br>';
          }
    
          if (this.UpdataComponentForm.get('address')?.invalid) {
            errorMessage += 'please enter the valid address<br>';
          }
    
          Swal.fire({
            icon: 'error',
            title: 'Oops...!',
            html: errorMessage
          });
    
          this.UpdataComponentForm.markAllAsTouched();
    
          return;
        }
    this.customerserive.updateCustomer(this.id,this.UpdataComponentForm.value).subscribe((res)=>{
     Swal.fire({
               icon: 'success',
               title: 'Success',
               text: 'Customer Added Successfully!'
             }).then(() => {
               this.router.navigateByUrl('/customers');
             });
      
    })
   }

      
   
}
