import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "IT", value: 10, fill: "#6366f1" },
  { name: "HR", value: 5, fill: "#10b981" },
  { name: "Sales", value: 8, fill: "#f59e0b" },
  { name: "Marketing", value: 6, fill: "#ef4444" },
];
export default function DepartmentChart() {
  return (
    <div className="card p-5">
      <h3 className="font-semibold mb-4">
        Departments
      </h3>

      <ResponsiveContainer
        width="100%"
        height={250}
      >
        <PieChart>
       <Pie
  data={data}
  dataKey="value"
  nameKey="name"
  outerRadius={90}
  label
/>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}