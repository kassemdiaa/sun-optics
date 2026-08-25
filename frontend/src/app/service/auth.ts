import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class Auth {
    private apiUrl = 'https://sun-optics-gey7wlhx1-kassem-diaa.vercel.app/api/auth'
    constructor(private http: HttpClient) { }
    register(data: any) {
        return this.http.post(`${this.apiUrl}/register`, data)
    }
    login(data: any) {
        return this.http.post(`${this.apiUrl}/login`, data)
    }
    savetoken(token: string) {
        localStorage.setItem("token", token)
    }
    gettoken() {
        return localStorage.getItem("token")
    }
    logout() {
        const token = this.gettoken();
        const headers = new HttpHeaders({
            'Authorization': `Bearer ${token}`
        });
        localStorage.removeItem("token")
        return this.http.post(`${this.apiUrl}/logout`, {}, { headers });
    }
    islogin() {
        return !!localStorage.getItem("token")
    }
    resetPassword(data: { oldPassword: string; newPassword: string }) {
        return this.http.post(`${this.apiUrl}/reset-password`, data);
    }
    requestOtp(email: string) {
        return this.http.post(`${this.apiUrl}/request-otp`, { email });
    }
    verifyEmail(data: { email: string; otp: string }) {
        return this.http.post(`${this.apiUrl}/verify-email`, data);
    }
    forgetPassword(data: { email: string; otp?: string; newPassword: string }) {
        return this.http.post(`${this.apiUrl}/forget-password`, data);
    }
}
