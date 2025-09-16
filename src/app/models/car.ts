export class CarModel { 
  carId: number
  brand: string
  model: string
  year: number
  color: string
  dailyRate: number
  carImage: string
  regNo: string

  constructor(){
    this.brand ='';
    this.carId =0
    this.carImage=" ";
    this.color=" ";
    this.dailyRate=0;
    this.model=''
    this.regNo=' ';
    this.year=0;
  }
}
 export interface APIResponse {
  message: string,
  result: boolean,
  data: any
}

export interface Booking {
  CustomerName: string;
  CustomerCity: string;
  MobileNo: string;
  Email: string;
  BookingId: number;
  CarId: number;
  BookingDate: string;   // ISO string
  Discount: number;
  TotalBillAmount: number;
}

export interface Customer {
  customerId: number;
  customerName: string;
  customerCity: string;
  mobileNo: string;
  email: string;
}

