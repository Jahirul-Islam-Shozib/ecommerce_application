import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable, tap} from "rxjs";
import {User} from "../models/User";
import {HttpClient} from "@angular/common/http";
import {environment} from "../../environments/environment";

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    token: string;
  };
}

export interface AuthUser {
  _id: string;
  name: string;
  company: string;
  employeeId: string | number;
  department: string;
  designation?: string | null;
  phone: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})

export class AuthService {
  private readonly baseUrl = `${environment.API_BASE_URL}/auth`;

  private currentUserSubject = new BehaviorSubject<AuthUser | null>(this.loadInitialUser());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
  }


  register(user: User): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}/register`, user);
  }

  login(identifier: string, password: string, rememberMe = false): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.baseUrl}/login`, {identifier, password})
      .pipe(
        tap(res => {
          const user = res.data.user;
          const token = res.data.token;

          this.clearStoredSession();
          const storage = rememberMe ? localStorage : sessionStorage;
          storage.setItem('currentUser', JSON.stringify(user));
          storage.setItem('token', token);
          this.currentUserSubject.next(user);
        })
      );
  }

  logout(): void {
    this.clearStoredSession();
    this.currentUserSubject.next(null);
  }

  private clearStoredSession(): void {
    for (const storage of [sessionStorage, localStorage]) {
      storage.removeItem('currentUser');
      storage.removeItem('token');
    }
  }

  get currentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  private loadInitialUser(): AuthUser | null {
    for (const storage of [sessionStorage, localStorage]) {
      const saved = storage.getItem('currentUser');
      const token = storage.getItem('token');
      if (saved && token) {
        try {
          const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
          const {exp} = JSON.parse(atob(payload));
          const user = JSON.parse(saved) as AuthUser | null;
          if (user?._id && typeof exp === 'number' && exp * 1000 > Date.now()) {
            return user;
          }
        } catch {
          // Clear malformed stored login data below.
        }
      }
      storage.removeItem('currentUser');
      storage.removeItem('token');
    }
    return null;
  }
}
