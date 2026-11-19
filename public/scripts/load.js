window.addEventListener("load", () => {
    if(sessionStorage.getItem("username") === null){
        window.location.replace("http://127.0.0.1:3000/login.html");
    }
    console.log("Working");
})