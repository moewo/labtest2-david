import { Component, OnInit, ChangeDetectorRef, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl } from '@angular/forms';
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

  yearControl = new FormControl('2020');
  missions = signal<Mission[]>([]);
  loading = signal(false);
  error = signal(false);

  constructor(
    private spaceXService: SpacexapiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.filterByYear(this.yearControl.value!);

    this.yearControl.valueChanges.subscribe((year) => {
      if (year) this.filterByYear(year);
    });
  }

  filterByYear(year: string): void {
    this.loading.set(true);
    this.error.set(false);
    this.missions.set([]);
    this.spaceXService.getLaunchesByYear(year).subscribe({
      next: (data) => {
        this.missions.set(data);
        this.loading.set(false);
        this.cdr.detectChanges();
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
        this.cdr.detectChanges();
      },
    });
  }

  goToDetails(flightNumber: number): void {
    this.router.navigate(['/missions', flightNumber]);
  }
}