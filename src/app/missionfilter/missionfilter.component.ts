import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Mission } from '../models/mission';
import { SpacexapiService } from '../network/spacexapi.service';

@Component({
  selector: 'app-missionfilter',
  standalone: false,
  templateUrl: './missionfilter.component.html',
  styleUrls: ['./missionfilter.component.css'],
})
export class MissionfilterComponent implements OnInit {
  years: string[] = [
    '2006','2007','2008','2009','2010','2011','2012','2013',
    '2014','2015','2016','2017','2018','2019','2020','2021','2022',
  ];
  selectedYear = '2020';
  missions: Mission[] = [];
  loading = false;
  error = false;

  constructor(
    private spaceXService: SpacexapiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.filterByYear(this.selectedYear);
  }

  filterByYear(year: string): void {
    this.selectedYear = year;
    this.loading = true;
    this.error = false;
    this.missions = [];
    this.spaceXService.getLaunchesByYear(year).subscribe({
      next: (data) => {
        this.missions = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = true;
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  goToDetails(flightNumber: number): void {
    this.router.navigate(['/missions', flightNumber]);
  }
}