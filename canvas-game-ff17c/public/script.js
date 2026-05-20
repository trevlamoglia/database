const canvas = document.getElementById("paintCanvas");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");

const brushBtn = document.getElementById("brushBtn");
const eraserBtn = document.getElementById("eraserBtn");

const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");

let painting = false;
let erasing = false;

function startPainting(event) {
  painting = true;
  draw(event);
}

function stopPainting() {
  painting = false;
  ctx.beginPath();
}

function draw(event) {
  if (!painting) return;

  const rect = canvas.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  ctx.lineWidth = brushSize.value;
  ctx.lineCap = "round";

  if (erasing) {
    ctx.strokeStyle = "#ffffff";
  } else {
    ctx.strokeStyle = colorPicker.value;
  }

  ctx.lineTo(x, y);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x, y);
}

brushBtn.addEventListener("click", () => {
  erasing = false;
});

eraserBtn.addEventListener("click", () => {
  erasing = true;
});

clearBtn.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

saveBtn.addEventListener("click", () => {
  const image = canvas.toDataURL("image/png");

  const link = document.createElement("a");
  link.href = image;
  link.download = "my-canvas-painting.png";

  link.click();
});

canvas.addEventListener("mousedown", startPainting);
canvas.addEventListener("mouseup", stopPainting);
canvas.addEventListener("mouseleave", stopPainting);
canvas.addEventListener("mousemove", draw);