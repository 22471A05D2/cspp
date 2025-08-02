import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { ContactusComponent} from './contactus/contactus.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { Component } from '@angular/core';





export const routes: Routes = [
    {
        'path':'home',
        component:HomeComponent
    },
    {
        'path':'aboutus',
        component:AboutusComponent
    },
    {
        'path':'contactus',
        component:ContactusComponent
    },
    {
        'path':'login',
        component:LoginComponent
    },
    {
        'path':'register',
        component:RegisterComponent
    }
];
