import { URL } from "./../scripts/utilities.js";


window.addEventListener("DOMContentLoaded", event => {
    const userData = {};

    fetch(`http://${URL}/data/xmans/profiles/${window.sessionStorage.getItem("username")}.json`).then(response => {
        response.json().then(data => {
            Object.assign(userData, {username: data.username, firstName: data.first, lastName: data.last, nickname: data.nickname})
            writeCard(userData)
        })
    })
});


function writeCard(data){
    document.getElementById("nickname").textContent = data.nickname;
    document.getElementById("name").textContent = `${data.firstName} ${data.lastName}`;
    document.getElementById("username").textContent = data.username;
}