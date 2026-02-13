







const userName = document.getElementById("userName");
const status = document.getElementById("status");
const button = document.getElementById("actionBtn");


userName.textContent = "Hanbolot"; 


button.addEventListener("click", function () {

   
    status.textContent = "В сети";


    status.style.color = "green";


    button.style.display = "none";

});