import { Injectable } from '@angular/core';
import { ActivityPoint } from '../interfaces/activity-point';

@Injectable({
  providedIn: 'root',
})
export class AnalyticsService {

  getActivityByHour(points: ActivityPoint[]):{ hour: string, count: number }[] {
  const grid = new Map<string, number>()

  for (const point of points) {
   const hour = new Date(point.timestamp).getHours()
    const key = hour.toString()

    if (grid.has(key)) {
      grid.set(key, grid.get(key)! + 1)
    } else {
      grid.set(key, 1)
    }
  }
  const result: { hour: string, count: number }[] = []
   for (const [key, count] of grid.entries()) {
  result.push({ hour: key, count })
}
return result

}
  
}
