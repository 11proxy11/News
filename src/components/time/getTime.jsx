import { useState, useEffect } from "react";

 


export default function TimeAgo({date}){
  const [timeAgo, setTimeAgo] = useState(getNow(date))

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeAgo(getNow(date))
    }, 100);
    return () => clearInterval(interval);
  }, [date]);
  return <h4>{timeAgo}</h4>
}


function getNow(dates){
    const date = new Date(dates);
    const now = new Date();
    const time = Math.floor((now - date) / 1000)

    if (time < 60) return 'Less than a minute ago';
    if(time < 3600) return `${Math.floor(time / 60)} minutes ago`;
    if(time < 86400) return `${Math.floor(time / 3600)} hours ago`;
    if(time > 86400) return date.toLocaleDateString()
  }
