import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { User } from '../models/user'; 
import { AuthResponse } from '../models/auth-response'; 
import { BROWSER_STORAGE } from '../storage'; 
import { Trip } from "../models/trip";
import { of as rxjsOf } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
@Injectable({
  providedIn: 'root'
})

export class TripDataService {

    constructor(private http: HttpClient) { }
    url = 'http://localhost:3000/api/trips';


    // Add login method
    login(user: User, passwd: string): Observable<AuthResponse> {
        return rxjsOf({ token: 'dummy-token' } as AuthResponse);
    }

     public register(user: any, passwd: string): Observable<any> {
    throw new Error('Method not implemented.');
  }

    getTrips(): Observable<Trip[]> {
        return this.http.get<Trip[]>(this.url);
    }

    addTrip(trip: Trip): Observable<Trip> {
        return this.http.post<Trip>(this.url, trip);
    }

    getTrip(tripcode: string): Observable<Trip> {
        return this.http.get<Trip>(this.url + '/' + tripcode);
    }

    updateTrip(trip: Trip): Observable<Trip> {
        return this.http.put<Trip>(this.url + '/' + trip.code, trip);
    }
}

function of(arg0: AuthResponse): Observable<AuthResponse> {
    throw new Error("Function not implemented.");
}
