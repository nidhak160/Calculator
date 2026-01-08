let screen = document.getElementById("screen");

function append(value) {
  if (screen.value === "0") {
    screen.value = value;
  } else {
    screen.value += value;
  }
}

function calculate() {
  try {
    screen.value = eval(screen.value);
  } catch {
    screen.value = "Error";
  }
}

function clearAll() {
  screen.value = "0";
}

function deleteLast() {
  screen.value = screen.value.slice(0, -1);
  if (screen.value === "") {
    screen.value = "0";
  }
}


