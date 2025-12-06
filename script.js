const time = document.getElementById("time");
const timeformat = document.getElementById("timeformat");
const days = document.getElementById("days");

const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

const showTime = ()=>{
    let date = new Date();

    let hr = date.getHours();
    let mins = date.getMinutes();
    let secs = date.getSeconds(); 
    let day = date.getDay();


    hr = hr<10 ? `0${hr}`: hr;
    mins = mins<10 ? `0${mins}`: mins;
    secs = secs<10 ? `0${secs}`: secs;

   
    time.innerHTML = `${hr} : ${mins} : ${secs}`;
    timeformat.innerHTML = hr>12 ? "PM":"AM";
    
    days.innerHTML = dayNames[day];
};

document.addEventListener('DOMContentLoaded', ()=>{
    setInterval(showTime, 1000);
});