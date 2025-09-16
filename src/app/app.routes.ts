import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { LayoutComponent } from './pages/layout/layout.component';
import { DasboardComponent } from './pages/dasboard/dasboard.component';
import { VehiclesComponent } from './pages/vehicles/vehicles.component';
import { BookingsComponent } from './pages/bookings/bookings.component';
import { CustomerComponent } from './pages/customer/customer.component';

export const routes: Routes = [
    {
        path:'',
        redirectTo: 'login',
        pathMatch: "full"
    },
    {
        path: 'login',
        component:LoginComponent
    },
    {
        path:'',
        component:LayoutComponent,
        children:[
            {
                path:'dashboard',
                component:DasboardComponent
            },
            {
                path:'vehicles',
                component:VehiclesComponent
            },
            {
                path:"Bookings",
                component:BookingsComponent
            },
            {
                path:"customerData",
                component:CustomerComponent
            }

        
        ]
    }
]; 
