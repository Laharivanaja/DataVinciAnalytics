import React from "react";
import { Card, CardContent } from "../components/ui/Card";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Completed", value: 400 },
  { name: "Pending", value: 300 },
  { name: "In Progress", value: 300 },
];

const COLORS = ["#4caf50", "#ff9800", "#2196f3"];

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginTop: "2rem" }}>
        {/* Card 1 */}
        <Card>
          <CardContent>
            <h2>Total Users</h2>
            <p style={{ fontSize: "2rem", fontWeight: "bold" }}>1,245</p>
          </CardContent>
        </Card>

        {/* Card 2 */}
        <Card>
          <CardContent>
            <h2>Active Projects</h2>
            <p style={{ fontSize: "2rem", fontWeight: "bold" }}>32</p>
          </CardContent>
        </Card>

        {/* Card 3 */}
        <Card>
          <CardContent>
            <h2>Revenue</h2>
            <p style={{ fontSize: "2rem", fontWeight: "bold" }}>$54,300</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart Section */}
      <div style={{ marginTop: "3rem", height: "300px" }}>
        <h2>Task Status</h2>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="value" outerRadius={100} label>
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Dashboard;
