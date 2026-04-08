import React, { useContext } from "react";
import { Legend, Pie, PieChart, Tooltip } from "recharts";
import { InastalledAppContext } from "../../context/InastalledAppProvider";
import useApps from "../../hook/useApps";

const DashboardPage = () => {
  const { inastalledApp } = useContext(InastalledAppContext);
  const { apps } = useApps();
  const uninastalledApps = apps.length - inastalledApp.length;
  const data = [
    { name: "Inastalled", value: inastalledApp.length, fill: "#0088FE" },
    { name: "Uninastalled", value: uninastalledApps, fill: "#00C49F" },
  ];

  return (
    <>
      <h2 className="font-semibold text-3xl text-center mt-10">
        Installed and uninstalled apps
      </h2>
      <div className="flex justify-center m-10">
        <PieChart
          style={{
            width: "100%",
            maxWidth: "500px",
            maxHeight: "80vh",
            aspectRatio: 1,
          }}
          responsive
        >
          <Pie
            data={data}
            innerRadius="80%"
            outerRadius="100%"
            // Corner radius is the rounded edge of each pie slice
            cornerRadius="50%"
            fill="#8884d8"
            // padding angle is the gap between each pie slice
            paddingAngle={5}
            dataKey="value"
            isAnimationActive={true}
          />
          <Legend />
          <Tooltip />
        </PieChart>
      </div>
    </>
  );
};

export default DashboardPage;
