import { Component, ViewChild, ElementRef, AfterViewInit, inject } from '@angular/core'
import * as L from 'leaflet'
import 'leaflet.heat'
import { ActivityService } from '../../services/activity.service';
import { HeatmapService } from '../../services/heatmap.service';

@Component({
  selector: 'app-map',
  imports: [],
  templateUrl: './map.html',
  styleUrl: './map.css',
})
export class Map implements AfterViewInit {



  @ViewChild('mapContainer') mapContainer!: ElementRef;

  private activityService = inject(ActivityService)
  private heatmapService = inject(HeatmapService)

 showHeatmap = true;

 showMarkers = true
  
 private markers: L.Marker[] = []


toggleMarkers() {
  this.showMarkers = !this.showMarkers
  
  for (const marker of this.markers) {
    if (this.showMarkers) {
      marker.addTo(this.map) 
    } else {
      this.map.removeLayer(marker)
    }
  }
}



  private map!: L.Map
  private heatLayer!: any



  toggleHeatmap() {
  this.showHeatmap = !this.showHeatmap
  debugger
  if (this.showHeatmap) {
    this.heatLayer?.addTo(this.map)
  } else {
    this.map.removeLayer(this.heatLayer)
  }
}


  initMap(){

      const iconDefault = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
  });
  L.Marker.prototype.options.icon = iconDefault;

  this.map = L.map(this.mapContainer.nativeElement).setView([41.9981, 21.4254], 13)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.map)
}



  updateHeatmap(data: [number, number, number][]) {
  if (this.heatLayer) {
    console.log('.', this.showHeatmap)
    this.map.removeLayer(this.heatLayer)
  }
  


   

  this.heatLayer = (L as any).heatLayer(data, {
  radius: 50,
  blur: 40,
  maxZoom: 17,
  max: 1.0,
  minOpacity: 0.5
}).addTo(this.map)
}

 ngAfterViewInit() {
  this.initMap()
  
 this.activityService.filteredActivities$.subscribe(points => {
  if (this.showHeatmap) {
  const heatData = this.heatmapService.aggregate(points)
  console.log('heatData:', heatData)
  this.updateHeatmap(heatData)
  }

  for (const marker of this.markers) {
    this.map.removeLayer(marker)
  }
  this.markers = []

   if (this.showMarkers) {
    for (const point of points) {
      const marker = L.marker([point.lat, point.lng])
      marker.addTo(this.map)
      this.markers.push(marker)
    }
  }
  

})
}


  
}
