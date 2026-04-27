import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivityPoint } from '../interfaces/activity-point';
import { BehaviorSubject, interval, tap, combineLatest, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ActivityService {

  private http = inject(HttpClient);
  private apiUrl = 'https://api.npoint.io/8b62becc19f34e020a5b';


  private pointsSubject = new BehaviorSubject<ActivityPoint[]>([]);
  public activities$ = this.pointsSubject.asObservable();
   
  private loadingSubject = new BehaviorSubject<boolean>(false)
  public loading$ = this.loadingSubject.asObservable()

  private filterSubject = new BehaviorSubject<'5min' | '1hour' | '24hours'>('24hours');
  public filter$ = this.filterSubject.asObservable();

   public filteredActivities$ = combineLatest([
  this.activities$,
  this.filter$
]).pipe(
  map(([points, filter]) => {
    if (points.length === 0) return points
    
    const now = Date.now()  // ← врати го ова
    const limits = {
      '5min'   : 5  * 60 * 1000,
      '1hour'  : 60 * 60 * 1000,
      '24hours': 24 * 60 * 60 * 1000
    }
    return points.filter(p => now - p.timestamp <= limits[filter])
  })
);

  constructor() {
    this.fetchData();
    this.startSimulation();
  }


  setFilter(filter: '5min' | '1hour' | '24hours'): void {
    this.filterSubject.next(filter);
  }

 
 fetchData() {
  this.loadingSubject.next(true);

  this.http.get<ActivityPoint[]>(this.apiUrl)
    .pipe(
      tap(data => {
        const now = Date.now();
        const maxApiTime = Math.max(...data.map(p => p.timestamp));
        const diff = now - maxApiTime;

        const adjusted = data.map(p => ({
          ...p,
          timestamp: p.timestamp + diff
        }));

        this.pointsSubject.next(adjusted);
        this.loadingSubject.next(false);
      })
    )
    .subscribe();
}

  // Генерира нова точка на секои 3 секунди
  startSimulation(): void {
    interval(3000).pipe(
      tap(() => {
        const currentPoints = this.pointsSubject.getValue();
        const newPoint: ActivityPoint = {
          id       : Math.random().toString(),
          userId   : Math.random().toString(),
          lat      : 41.9987 + (Math.random() - 0.5) * 0.05,
          lng      : 21.4251 + (Math.random() - 0.5) * 0.05,
          timestamp: Date.now()
        };
        this.pointsSubject.next([...currentPoints, newPoint]);
      })
    ).subscribe();
  }

}