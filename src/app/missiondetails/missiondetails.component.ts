import { Component, OnInit, ChangeDetectorRef, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Mission } from '../models/mission';
import { SpacexapiService } from '../network/spacexapi.service';

@Component({
  selector: 'app-missiondetails',
  standalone: false,
  templateUrl: './missiondetails.component.html',
  styleUrls: ['./missiondetails.component.css'],
})
export class MissiondetailsComponent implements OnInit {
  mission = signal<Mission | null>(null);
  loading = signal(true);
  error = signal(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private spaceXService: SpacexapiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.spaceXService.getMissionDetails(id).subscribe({
      next: (data) => {
        this.mission.set(data);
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

  goBack(): void {
    this.router.navigate(['/missions']);
  }
}