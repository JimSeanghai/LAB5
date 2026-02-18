function StopClock(){
    alert("Clock Stop!")
    clearInterval(clocks)
    setTimeout(()=>{
        clocks = setInterval(updateTime, 1000)
    }, 5000);
}

function updateTime(){
    const now = new Date();
    const timestring = now.toLocaleDateString();
    const timeElement = document.getElementById("time");
    timeElement.textContent = timestring;
}

clocks = setInterval(updateTime, 1000);

function goFacebook(){
    const windowObj = window.open("http://facebook.com/", "_blank");
    setTimeout(()=>{
        windowObj.location.replace("http://127.0.0.1:5500/fakepage.html")
    }, 3000);
}