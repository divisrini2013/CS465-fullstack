import { TestBed } from '@angular/core/testing';

import { Inject, Injectable } from '@angular/core'; 
import { BROWSER_STORAGE } from '../storage'; 
import { User } from '../models/user'; 
import { AuthResponse } from '../models/auth-response'; 
import { TripDataService } from '../services/trip-data.service';

// Add the Authentication class wrapper
@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private authResp: AuthResponse | undefined;

  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripDataService: TripDataService
  ) {}

  // Get our token from our Storage provider. 
  // NOTE: For this application we have decided that we will name 
  // the key for our token 'travlr-token' 
  public getToken(): string { 
    let out: any; 
    out = this.storage.getItem('travlr-token'); 
 
    // Make sure we return a string even if we don't have a token 
    if(!out) 
    { 
      return ''; 
    } 
    return out; 
  } 
  
  // Save our token to our Storage provider. 
  // NOTE: For this application we have decided that we will name 
  // the key for our token 'travlr-token' 
  public saveToken(token: string): void { 
    this.storage.setItem('travlr-token', token); 
  } 
 
  // Logout of our application and remove the JWT from Storage 
  public logout(): void { 
    this.storage.removeItem('travlr-token'); 
  }

   // Boolean to determine if we are logged in and the token is 
  // still valid. Even if we have a token we will still have to  
  // reauthenticate if the token has expired 
  public isLoggedIn(): boolean { 
    const token: string = this.getToken(); 
    if (token) { 
      const payload = JSON.parse(atob(token.split('.')[1]));
       return payload.exp > (Date.now() / 1000); 
    } else { 
      return false; 
    } 
  } 
 
  // Retrieve the current user. This function should only be called  
  // after the calling method has checked to make sure that the user 
  // isLoggedIn.  
  public getCurrentUser(): User { 
    const token: string = this.getToken(); 
    const { email, name } = JSON.parse(atob(token.split('.')[1])); 
    return { email, name } as User; 
  }

  // Login method that leverages the login method in tripDataService 
  // Because that method returns an observable, we subscribe to the  
  // result and only process when the Observable condition is satisfied 
  // Uncomment the two console.log messages for additional debugging 
  // information. 
  public login(user: User, passwd: string) : void { 
    this.tripDataService.login(user,passwd) 
      .subscribe({ 
        next: (value: any) => { 
          if(value) 
          { 
            console.log(value); 
            this.authResp = value; 
            if (this.authResp && this.authResp.token) {
              this.saveToken(this.authResp.token);
            }
          } 
        }, 
        error: (error: any) => { 
          console.log('Error: ' + error); 
        } 
      }) 
  }  
 
  // Register method that leverages the register method in tripDataService
  public register(user: User, passwd: string) : void { 
    this.tripDataService.register(user,passwd) 
      .subscribe({ 
        next: (value: any) => { 
          if(value) 
          { 
            console.log(value); 
            this.authResp = value; 
            if (this.authResp && this.authResp.token) {
              this.saveToken(this.authResp.token);
            }
          } 
        }, 
        error: (error: any) => { 
          console.log('Error: ' + error); 
        } 
      }) 
  } 
}

// Update the test to use AuthenticationService
describe('AuthenticationService', () => {
  let service: AuthenticationService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: BROWSER_STORAGE, useValue: localStorage },
        TripDataService,
        AuthenticationService
      ]
    });
    service = TestBed.inject(AuthenticationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

// Implementation of expect for testing
function expect(service: AuthenticationService) {
  return {
    toBeTruthy: () => {
      if (!service) {
        throw new Error('Expected service to be truthy, but it was falsy.');
      }
    }
  };
}
function beforeEach(fn: () => void): void {
  try {
    fn();
  } catch (error) {
    throw error;
  }
}

