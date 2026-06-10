// task 1

const greeting = document.getElementById("greeting");
        const btn = document.getElementById("change-btn");

        btn.onclick = function(){
            greeting.textContent = "Good Evening!";
            greeting.style.color = "blue";
            greeting.style.fontSize = "70px";
        }



