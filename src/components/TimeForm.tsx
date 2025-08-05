"use client"
import React from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
interface Props { 
     onAdd: (activity: string, hours: number) => void;
}
export default function TimeForm({onAdd}:Props) {
     const [activity, setActivity] = React.useState("");
     const [hours, setHours] = React.useState("");
     
     const handleSubmit = (e: React.FormEvent) => {
          e.preventDefault();
          if (!activity.trim() || !hours) {
               alert("Please fill in both fields.");
          }
          onAdd(activity,Number(hours));
     }
  return (
       <div className='space-y-4'>
            
            <Input placeholder='Activity (e.g.Sleep)' value={activity} onChange={(e) =>setActivity(e.target.value)}
            />
             <Input type='number' placeholder='Hours (e.g.8)' value={hours} onChange={(e) =>setHours (e.target.value)}
            />
            <Button className='w-full' onClick={handleSubmit}>Add Activity</Button>
    </div>
  )
}
