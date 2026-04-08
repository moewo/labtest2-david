import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Mission } from '../models/mission';

@Injectable({ providedIn: 'root' })
export class SpacexapiService {
  private readonly BASE_URL = 'https://api.spacexdata.com/v3/launches';
  private readonly headers = new HttpHeaders({ 'Cache-Control': 'no-cache' });

  constructor(private http: HttpClient) {}

  getAllLaunches(): Observable<Mission[]> {
    return this.http.get<Mission[]>(this.BASE_URL, { headers: this.headers });
  }

  getLaunchesByYear(year: string): Observable<Mission[]> {
    return this.http.get<Mission[]>(`${this.BASE_URL}?launch_year=${year}`, { headers: this.headers });
  }

  getMissionDetails(flightNumber: number): Observable<Mission> {
    return this.http.get<Mission>(`${this.BASE_URL}/${flightNumber}`, { headers: this.headers });
  }
}