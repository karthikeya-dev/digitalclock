// let d=new Date()
// console.log(d);
// console.log(d.getDate());
// console.log(d.getDay());
// console.log(d.getFullYear());
// console.log(d.getHours());
// console.log(d.getMinutes());
// console.log(d.getSeconds());
// console.log(d.getMilliseconds());
// console.log(d.getMonth());
// console.log(d.getTime());
// console.log(d.toDateString());
// console.log(d.toLocaleTimeString());
// console.log(d.toString());


let d=new Date()
let display=document.getElementById("display")
let datedisplay=document.getElementById("dateDisplay")

let hrs=d.getHours()
let min=d.getMinutes()
let sec=d.getSeconds()
let day=d.getDay()
let month=d.getMonth()
let year=d.getFullYear()

let timer;
let is_running=false

display.textContent=`${hrs}:${min}:${sec}`

let days=["sun","mon","tue","wed","thurs","fri","sat"]
let months=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"]

function update(){
    let h=hrs<10?"0"+hrs:hrs
    let m=min<10?"0"+min:min
    let s=sec<10?"0"+sec:sec


    datedisplay.textContent=`${days[day]}-${months[month]}-${year}`
    display.textContent=`${h}:${m}:${s}`
}

setInterval(()=>{
        sec++
        if(sec==60){
            min++
            sec=0
        }
        if(min==60){
            hrs++
            min=0
        }
        update()
    },1000)
    














