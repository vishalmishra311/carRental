import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { APIResponse, Customer } from '../../models/car';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customer',
  imports: [CommonModule],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})
export class CustomerComponent implements OnInit  {
 http = inject(HttpClient)
public apiUrl = "/api/CarRentalApp/GetCustomers";
public customers: Customer[] = [];

  ngOnInit(): void {
    this.http.get<any>(this.apiUrl).subscribe((res) => {
      if (res && res.result && res.data) {
        this.customers = res.data;
      }
    });
}

public onDeleteCustomer(id: number) {
  if(confirm("Are you sure you want to delete this customer?")) {
    this.http.delete<APIResponse>("/api/CarRentalApp/DeletCustomerById?customerId=" + id)
      .subscribe(res => {
        if(res.result){
          alert("Customer deleted successfully");
          this.getAllCustomers(); // Refresh the list
        } else {
          alert(res.message);
        }
      });
  }

}

public getAllCustomers() {
  this.http.get<any>("https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCustomers")
    .subscribe(res => {
      if(res.result && res.data){
        this.customers = res.data;
      }
    });
}
}
