import { Component } from '@angular/core';
import { ActivityService } from '../../services/activity.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-filters',
  imports: [NgClass],
  templateUrl: './filters.html',
  styleUrl: './filters.css',
})
export class Filters {
  activeFilter = '24hours';

  constructor( private activityService: ActivityService){}

  setFilter(filter: '5min' | '1hour' | '24hours'){
    this.activeFilter = filter
     this.activityService.setFilter(filter)
  }
}
