import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Mission } from '../models/mission';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SpacexapiService {
  private readonly BASE_URL = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAllLaunches(): Observable<Mission[]> {
    return this.http.get<Mission[]>(this.BASE_URL);
  }

  getLaunchesByYear(year: string): Observable<Mission[]> {
    return this.http.get<Mission[]>(`${this.BASE_URL}?launch_year=${year}`);
  }

  getMissionDetails(flightNumber: number): Observable<Mission> {
    return this.http.get<Mission>(`${this.BASE_URL}/${flightNumber}`);
  }
}