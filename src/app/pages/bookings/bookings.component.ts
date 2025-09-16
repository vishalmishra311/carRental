import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Booking } from '../../models/car';

@Component({
  selector: 'app-bookings',
  imports: [ReactiveFormsModule],
  templateUrl: './bookings.component.html',
  styleUrl: './bookings.component.css'
})
export class BookingsComponent {

  bookingForm: FormGroup;
  http =inject(HttpClient)
   private apiUrl = 'https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewBooking';

  constructor(private fb: FormBuilder) {
    this.bookingForm = this.fb.group({
      CustomerName: ['', Validators.required],
      CustomerCity: ['', Validators.required],
      MobileNo: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      Email: ['', [Validators.required, Validators.email]],
      BookingId: [0, Validators.required],
      CarId: [0, Validators.required],
      BookingDate: ['', Validators.required],
      Discount: [0],
      TotalBillAmount: [0],
    });
  }

   onSubmit() {
    const bookingData: Booking = this.bookingForm.value;
    this.http.post(this.apiUrl,bookingData).subscribe((res)=>{
      if (res){
        alert("Form submitted")
      }
    })
    this.bookingForm.reset()
  }
}
