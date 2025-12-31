let timer = document.getElementById("time");
let time = 25 * 60;
let statusText = document.getElementById("statustext");
function updateTimer() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
    timer.innerHTML = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

let worksession = true;
let timerInterval;

let starter = document.getElementById("start");
starter.addEventListener("click", () => {
    clearInterval(timerInterval); // FIX 1: stop previous interval
    if (worksession) {
        time = 25 * 60;
        timerInterval = setInterval(() => {
            statusText.innerHTML = "Work session in progress...";
            statusText.style.backgroundColor = "#FF6347"; // Tomato color for work
            if (time > 0) {
                time--;              // FIX 2: decrement first
                updateTimer();
                // then update UI
            } else {
                worksession = false
                clearInterval(timerInterval);
                time = 5 * 60;
                statusText.innerHTML = "Break session in progress...";
                statusText.style.backgroundColor = "#00ADB5"; // Teal color for break
            }
        }, 10)
    }
    else{
        time = 5 * 60;
        timerInterval = setInterval(() => {
            statusText.innerHTML = "Break session in progress...";
            statusText.style.backgroundColor = "#00ADB5"; // Teal color for break
            if (time > 0) {
                time--;              // FIX 2: decrement first
                updateTimer();
                // then update UI
            } else {
                worksession = true
                clearInterval(timerInterval);
                time = 25 * 60;
            }
        }, 10)
    }
});

let pauser = document.getElementById("pause");
pauser.addEventListener("click", () => {
    clearInterval(timerInterval);
});

let resetter = document.getElementById("reset");
resetter.addEventListener("click", () => {
    clearInterval(timerInterval);
    time = 25 * 60;
    updateTimer();
});
