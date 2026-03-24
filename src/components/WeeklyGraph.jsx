import { Line } from "react-chartjs-2";
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
PointElement,
LineElement,
Tooltip,
Legend
} from "chart.js";

ChartJS.register(
CategoryScale,
LinearScale,
PointElement,
LineElement,
Tooltip,
Legend
);

export default function WeeklyGraph({totalHours}){

const data={
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],

datasets:[
{
label:"Weekly Study Hours",
data:[
totalHours,
totalHours/2,
totalHours/3,
totalHours/1.5,
totalHours/4,
totalHours/2.5,
totalHours/3
],
borderColor:"#22c55e",
backgroundColor:"#22c55e"
}
]

};

return(

<div style={styles.container}>

<h3>📊 Weekly Analytics</h3>

<Line data={data}/>

</div>

)

}

const styles={

container:{
background:"white",
padding:"20px",
borderRadius:"10px",
marginTop:"20px",
boxShadow:"0 5px 15px rgba(0,0,0,0.1)"
}

};