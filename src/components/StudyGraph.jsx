import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

const data = [
 { day: "Mon", hours: 2 },
 { day: "Tue", hours: 3 },
 { day: "Wed", hours: 1 },
 { day: "Thu", hours: 4 }
];

export default function StudyGraph() {
  return (
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="day" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="hours" stroke="#8884d8" />
    </LineChart>
  );
}