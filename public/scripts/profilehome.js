import { URL } from "./../scripts/utilities.js";


window.addEventListener("DOMContentLoaded", event => {
    fetch(`http://${URL}/profile/${window.sessionStorage.getItem("username")}.json`).then(response => {
        response.json().then(data => {
            writeCard(data);
        })
    })
});


function writeCard(data){
    document.getElementById("nickname").textContent = data.nickname;
    document.getElementById("name").textContent = `${data.first} ${data.last}`;
    document.getElementById("username").textContent = data.username;
    document.getElementById("alltimeHours").textContent = data.allHours;
    document.getElementById("alltimeMissions").textContent = data.allMissions;
    document.getElementById("monthHours").textContent = data.hours;
    document.getElementById("monthMissions").textContent = data.missions;    
}