import { Injectable } from '@angular/core';
import { ActivityPoint } from '../interfaces/activity-point';

@Injectable({
  providedIn: 'root',
})
export class HeatmapService {

  gridSize = 0.01;

  aggregate(points: ActivityPoint[]): [number, number, number][] {
  const grid = new Map<string, number>()

  for (const point of points) {
    const cellLat = Math.floor(point.lat / this.gridSize) * this.gridSize
    const cellLng = Math.floor(point.lng / this.gridSize) * this.gridSize
    const key = `${cellLat}_${cellLng}`

    if (grid.has(key)) {
      grid.set(key, grid.get(key)! + 1)
    } else {
      grid.set(key, 1)
    }
  }

  const max = Math.max(...grid.values())

  const result : [number, number, number] [] = [];

  for(const[key, count] of grid.entries()) {
    const [lat,lng] = key.split('_').map(Number)
    const intensity = count / max
    result.push ([lat, lng, intensity])
  }
  return result
}
  
}
