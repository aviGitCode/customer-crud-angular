import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import Swal from 'sweetalert2';
import { CustomerService } from 'src/app/service/customer.service';

@Component({
  selector: 'app-post-customer',
  templateUrl: './post-customer.component.html',
  styleUrls: ['./post-customer.component.css']
})
export class PostCustomerComponent implements OnInit {

  postCustomerForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.postCustomerForm = this.fb.group({

      name: [null, Validators.required],

      email: [null, [Validators.required,Validators.email]],

      address: [null, Validators.required],

      phone: [ null,[Validators.required,Validators.pattern("^[0-9]{10}$")]]

    });

  }

  postCustomer() {

    if (this.postCustomerForm.invalid) {

      let errorMessage = '';

      if (this.postCustomerForm.get('name')?.invalid) {
        errorMessage += 'Customer Name is required<br>';
      }

      if (this.postCustomerForm.get('email')?.invalid) {
        errorMessage += 'Please enter a valid Email<br>';
      }

      if (this.postCustomerForm.get('phone')?.invalid) {
        errorMessage += 'Phone Number must be exactly 10 digits<br>';
      }

      if (this.postCustomerForm.get('address')?.invalid) {
        errorMessage += 'Address is required<br>';
      }

      Swal.fire({
        icon: 'error',
        title: 'Oops...!',
        html: 'Please fill in all required fields before submitting the form.'
      });

      this.postCustomerForm.markAllAsTouched();

      return;
    }

    console.log(this.postCustomerForm.value);

    this.customerService.postCusstomer(this.postCustomerForm.value)
      .subscribe((res) => {

        console.log(res);

        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Customer Added Successfully!'
        }).then(() => {
          this.router.navigateByUrl('/customers');
        });

      });

  }

}