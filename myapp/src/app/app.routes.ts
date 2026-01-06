import { Routes } from '@angular/router';
import { SearchComponent } from '../pages/search/search.component';
import { SearchResultComponent } from '../pages/search-result/search-result.component';
import { BookTicketComponent } from '../pages/book-ticket/book-ticket.component';
import { LoginComponent } from '../pages/login/login.component';
import { MyBookingComponent } from '../pages/my-booking/my-booking.component';

export const routes: Routes = [

    {
        path: '',
        redirectTo: 'search',
        pathMatch: 'full',
    },

    {
        path: 'login',
        component: LoginComponent
    },

    {
        path: 'search',
        component: SearchComponent,
    },

    {
        path: 'search-result/:from/:to/:date',
        component: SearchResultComponent,
    },

    {
        path: 'book-ticket/:scheduleId',
        component: BookTicketComponent,
    },

    {
        path: 'my-booking/:seatNo/:name/:age/:gender',
        component: MyBookingComponent,
    },

    {
        path: 'login',
        component: LoginComponent,
    }
];
