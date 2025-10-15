import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TripData {
  
}

import { InjectionToken } from '@angular/core'; 
export const BROWSER_STORAGE = new 
InjectionToken<Storage>('Browser Storage', { 
providedIn: 'root', 
factory: () => localStorage 
});
export class Storage{
  
}