import React from 'react'
import { Pie } from 'react-chartjs-2'
import {
     Chart as ChartJS,
     ArcElement,
     Tooltip,
     Legend
} from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);
interface Props {
     data: { activity: string, hours: number }[];
}
export default function TimeChart({ data }: Props) {
     const chartData = {
          labels: data.map((d) => d.activity),
          datasets: [{
               label: 'Hours',
               data: data.map((d) => d.hours),
               backgroundColor: [  'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',],
               borderColor: ['rgba(255, 99, 132, 1)', 
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)'],
               borderWidth: 1,
          }]
     }
  return (
    <div>
      <Pie data={chartData} />
    </div>
  )
}
