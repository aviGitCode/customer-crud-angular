import { Component, OnInit } from '@angular/core';

import { CustomerService } from 'src/app/service/customer.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-get-all-customer',
  templateUrl: './get-all-customer.component.html',
  styleUrls: ['./get-all-customer.component.css']
})
export class GetAllCustomerComponent implements OnInit {

  customers: any[] = [];

  // sreacrBar start

  allCustomers: any[] = [];

searchKeyword: string = '';
// sreacrBar end

  constructor(private customerservice : CustomerService) { }

  ngOnInit(): void {
    this.getAllcustomers();
  }

  getAllcustomers(){
    this.customerservice.getAllCustomers().subscribe((res)=>{
      console.log(res);
      this.customers=res; 
      this.allCustomers = res;   // ----->searchPart
      
      
    })
  }

  deleteCustomer(id:number){
    this.customerservice.deleteCustomer(id).subscribe((res)=>{
      console.log(res);
      this.getAllcustomers();
      
    })
  }


  searchCustomer() {      //---->searchCustomer (new)

  this.customers = this.allCustomers.filter(customer =>
    customer.name.toLowerCase()
      .includes(this.searchKeyword.toLowerCase())
  );

}

}
