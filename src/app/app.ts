import { Component, signal, inject } from '@angular/core';
import { Map } from './components/map/map';
import { Filters } from './components/filters/filters';
import { Chart } from './components/chart/chart';
import { ActivityService } from './services/activity.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [Filters, Map, Chart, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  activityService = inject(ActivityService)
  protected readonly title = signal('angular-activity-mapp');
}