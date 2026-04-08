import { Component, OnInit, ChangeDetectorRef, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl } from '@angular/forms';
import { Mission } from '../models/mission';
import { SpacexapiService } from '../network/spacexapi.service';

@Component({
  selector: 'app-missionlist',
  standalone: false,
  templateUrl: './missionlist.component.html',
  styleUrls: ['./missionlist.component.css'],
})
export class MissionlistComponent implements OnInit {
  missions = signal<Mission[]>([]);
  loading = signal(true);
  error = signal(false);
  searchTerm = signal('');

  searchControl = new FormControl('');

  filteredMissions = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.missions().filter(m =>
      m.mission_name.toLowerCase().includes(term)
    );
  });

  constructor(
    private spaceXService: SpacexapiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.searchControl.valueChanges.subscribe((val) => {
      this.searchTerm.set(val ?? '');
      this.cdr.detectChanges();
    });

    this.spaceXService.getAllLaunches().subscribe({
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