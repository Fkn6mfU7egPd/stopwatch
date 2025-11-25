const start_button = document.getElementById("start");
const reset_button = document.getElementById("reset");
const pause_resume_button = document.getElementById("pause-resume");
const stopwatch_seconds = document.getElementById("seconds");
const stopwatch_precise = document.getElementById("precise");

let start_time = 0;
let pause_time = 0;
let stop = false;

function frame(){
  if (stop) return;
  const time = (performance.now() - start_time) / 1000;
  const matches = time.toFixed(4).match(/^(\d+)(\.\d*)$/);
  if (time >= 60 * 60){
    matches[1] = Math.floor(time / (60 * 60)) + ":" + Math.floor(time / 60 % 60).toString().padStart(2, "0") + ":" + Math.floor(time % 60).toString().padStart(2, "0");
  } else if (time >= 60){
    matches[1] = Math.floor(time / 60) + ":" + Math.floor(time % 60).toString().padStart(2, "0");
  }
  stopwatch_seconds.textContent = matches[1];
  stopwatch_precise.textContent = matches[2];
  requestAnimationFrame(frame);
}

start_button.addEventListener("click", event => {
  start_time = performance.now();
  stop = false;
  frame();
  pause_resume_button.classList.remove("hidden");
  reset_button.classList.remove("hidden");
  start_button.classList.add("hidden");
});

pause_resume_button.addEventListener("click", event => {
  if (stop){
    pause_resume_button.querySelector("span").textContent = "一時停止";
    start_time = performance.now() - pause_time;
    pause_time = 0;
    stop = !stop;
    frame();
  }else{
    pause_resume_button.querySelector("span").textContent = "再開";
    pause_time = performance.now() - start_time;
    stop = !stop;
  }
});

reset_button.addEventListener("click", event => {
  start_time = performance.now();
  pause_time = 0;
  stopwatch_seconds.textContent = "0";
  stopwatch_precise.textContent = ".0000";
  pause_resume_button.querySelector("span").textContent = "一時停止";
  stop = true;
  start_button.classList.remove("hidden");
  pause_resume_button.classList.add("hidden");
  reset_button.classList.add("hidden");
  reset_button.classList.add("hidden");
});

addEventListener("keydown", event => {
  const key = event.key;
  if (key === " "){
    event.preventDefault();
    if (start_button.classList.contains("hidden")){
      pause_resume_button.click();
    }else{
      start_button.click();
    }
  }else if (key === "Escape"){
    event.preventDefault();
    if (!reset_button.classList.contains("hidden")) reset_button.click();
  }
});