"use client"
import TimeForm from "@/components/TimeForm";
import TimeChart from "@/components/TimeChart";
import React from "react";


export default function Home() {
     const [data, setData] = React.useState<{ activity: string; hours: number }[]>([]);
     const handleAddActivity = (activity: string, hours: number) => {
      
       setData((prevData) => [...prevData, { activity, hours }]);
       
      }

  return (
    <div className="flex items-center justify-center min-h-svh bg-gray-100">
      <div className="min-w-md mx-auto mt-10 p-6 bg-amber-50 rounded-lg shadow-md space-y-6">
                 <h2 className="font-bold text-2xl text-gray-800">Time Tracker App</h2>
        <TimeForm onAdd={handleAddActivity} />
        <TimeChart data={data} />
      </div>
    </div>
  );
}
