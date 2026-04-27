import { Component, AfterViewInit, inject } from '@angular/core'
import * as am5 from '@amcharts/amcharts5'
import * as am5xy from '@amcharts/amcharts5/xy'
import am5themes_Animated from '@amcharts/amcharts5/themes/Animated'
import { ActivityService } from '../../services/activity.service'
import { AnalyticsService } from '../../services/analytics.service'

@Component({
  selector: 'app-chart',
  imports: [],
  templateUrl: './chart.html',
  styleUrl: './chart.css'
})
export class Chart implements AfterViewInit {

  private activityService = inject(ActivityService)
  private analyticsService = inject(AnalyticsService)

  ngAfterViewInit() {
    this.initChart()
  }

  initChart() {
   
    const root = am5.Root.new('chartdiv')
    root.setThemes([am5themes_Animated.new(root)])

   
    const chart = root.container.children.push(
      am5xy.XYChart.new(root, {})
    )

    const xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: 'hour',
        renderer: am5xy.AxisRendererX.new(root, {})
      })
    )

  
    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        renderer: am5xy.AxisRendererY.new(root, {})
      })
    )

    const series = chart.series.push(
      am5xy.LineSeries.new(root, {
        xAxis,
        yAxis,
        valueYField: 'count',
        categoryXField: 'hour'
      })
    )

    this.activityService.filteredActivities$.subscribe(points => {
      const data = this.analyticsService.getActivityByHour(points)
      xAxis.data.setAll(data)
      series.data.setAll(data)
    })
  }
}