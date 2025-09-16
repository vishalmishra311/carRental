import { Component, inject, OnInit } from '@angular/core';
import { APIResponse, CarModel } from '../../models/car';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vehicles',
  imports: [FormsModule,CommonModule],
  templateUrl: './vehicles.component.html',
  styleUrl: './vehicles.component.css'
})
export class VehiclesComponent implements OnInit{
  newCarobj:CarModel;
  http =inject(HttpClient)
  carList: CarModel[]=[]

  constructor(){
    this.newCarobj=new CarModel()
  }
  ngOnInit(): void {
    this.getAllCars()
  }
  getAllCars(){
    this.http.get<APIResponse>('https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCars').subscribe((res:APIResponse)=>{
      this.carList=res.data
      console.log(this.carList);
      
      
    })
  }

  onaSaveCar(){
    debugger
    this.http.post<APIResponse>("https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCar",this.newCarobj).subscribe((res:APIResponse)=>{
      debugger;
      if(res.result){
        alert("vehivle created successfully")
      }
      else{
        alert(res.message)
      }
    })
  }

  onedit(v:CarModel){
    this.newCarobj =v;
  }

  onUpdateCar(){
    this.http.put<APIResponse>("https://freeapi.miniprojectideas.com/api/CarRentalApp/updateCar",this.newCarobj).subscribe((res:APIResponse)=>{
      debugger;
      if(res.result){
        alert("vehivle updated successfully")
        this.getAllCars();
      }
      else{
        alert(res.message)
      }
    })
  }

  onDelete(id:number){
      this.http.delete<APIResponse>("https://freeapi.miniprojectideas.com/api/CarRentalApp/DeleteCarbyCarId?carid="+id).subscribe((res:APIResponse)=>{
      debugger;
      if(res.result){
        alert("vehicle Deleted successfully")
        this.getAllCars();
      }
      else{
        alert(res.message)
      }
    })
  }
}
