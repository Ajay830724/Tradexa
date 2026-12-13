import {Chart as ChartJS,CategoryScale,LinearScale,BarElement,Title,Tooltip,Legend, ArcElement} from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'


ChartJS.register(CategoryScale,LinearScale,BarElement,Title,Tooltip,Legend,ArcElement)


export function VerticalBarChart({data}) {
  return (
    <Bar
      data={data}
    />
  )
}

export function DoughnutChart({data}) {
  return <Doughnut data={data}/>
}


