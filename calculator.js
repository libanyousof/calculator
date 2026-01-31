const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");
buttons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if(btn.value === "AC") {
      display.value = "";
    } else if(btn.value === "Del") {
      display.value = display.value.slice(0, -1);
    } else if(btn.value === "=") {
      display.value = eval(display.value);
    } else {
      display.value += btn.value;
    }
  });
});


