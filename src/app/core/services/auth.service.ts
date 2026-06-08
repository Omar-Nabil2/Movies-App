import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { User } from '../interfaces/user';
import { UserData } from '../interfaces/user-data';

const initialUserData: UserData = {
  _id: '0',
  first_name: '',
  last_name: '',
  email: '',
  age: 0,
  iat: 0,
  __v: 0
};

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  userData: BehaviorSubject<UserData> = new BehaviorSubject<UserData>(initialUserData);

  private get registeredUsers(): any[] {
    return JSON.parse(localStorage.getItem('mock_registered_users') || '[]');
  }
  private set registeredUsers(users: any[]) {
    localStorage.setItem('mock_registered_users', JSON.stringify(users));
  }

  constructor(private _HttpClient: HttpClient, private _Router: Router) {
    if (localStorage.getItem('userToken')) {
      this.saveUser();
    }
  }

  saveUser(): void {
    let user = localStorage.getItem('userToken');
    if (user) {
      try {
        let decode: UserData = JSON.parse(user);
        this.userData.next(decode);
      } catch {
        localStorage.removeItem('userToken');
        this.userData.next(initialUserData);
      }
    }
  }

  register(registerForm: User): Observable<any> {
    const users = this.registeredUsers;

    const userExists = users.some(u => u.email === registerForm.email);
    if (userExists) {
      return throwError(() => ({ error: { message: 'Email already exists' } }));
    }

    users.push(registerForm);
    this.registeredUsers = users;

    return of({ message: 'success' });
  }

  login(loginForm: User): Observable<any> {
    const users = this.registeredUsers;

    const foundUser = users.find(u => u.email === loginForm.email && u.password === loginForm.password);

    if (!foundUser) {
      return throwError(() => ({ error: { message: 'Invalid email or password' } }));
    }

    const mockUserData: UserData = {
      _id: Math.random().toString(36).substr(2, 9),
      first_name: foundUser.first_name || 'User',
      last_name: foundUser.last_name || '',
      email: foundUser.email,
      age: foundUser.age || 0,
      iat: Math.floor(Date.now() / 1000),
      __v: 0
    };

    localStorage.setItem('userToken', JSON.stringify(mockUserData));
    this.saveUser();

    return of({ message: 'success', token: 'mock-token-active' });
  }

  logout() {
    localStorage.removeItem("userToken");
    this.userData.next(initialUserData);
    this._Router.navigate(['/login']);
  }
}
