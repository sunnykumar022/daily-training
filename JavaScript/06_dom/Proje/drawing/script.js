const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

// Set canvas size dynamically
canvas.width = window.innerWidth * 0.9;
canvas.height = window.innerHeight * 0.7;

let isDrawing = false;

// Drawing events
canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
});

canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
});

canvas.addEventListener("mouseup", () => {
  isDrawing = false;
});

canvas.addEventListener("mouseleave", () => {
  isDrawing = false;
});

// Color picker
const colorPicker = document.getElementById("color-btn");
ctx.strokeStyle = "red";

colorPicker.addEventListener("input", () => {
  ctx.strokeStyle = colorPicker.value;
});

// Line style
ctx.lineCap = "round";
ctx.lineJoin = "round";

// Size slider
const sizeSlider = document.getElementById("size-slider");
ctx.lineWidth = sizeSlider.value;

sizeSlider.addEventListener("input", () => {
  ctx.lineWidth = sizeSlider.value;
});

// Clear button
const clearBtn = document.getElementById("clear-btn");
clearBtn.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

// Save button
const saveBtn = document.getElementById("save-btn");
saveBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "drawing.png";
  link.href = canvas.toDataURL();
  link.click();
});

// Dark/Light mode
const darkBtn = document.getElementById("dark-btn");
const lightBtn = document.getElementById("light-btn");

darkBtn.addEventListener("click", () => {
  document.body.style.backgroundColor = "black";
  document.body.style.color = "white";
});

lightBtn.addEventListener("click", () => {
  document.body.style.backgroundColor = "rgb(167, 239, 167)";
  document.body.style.color = "black";
});

// Touch support for mobile
canvas.addEventListener("touchstart", (e) => {
  isDrawing = true;
  ctx.beginPath();
  ctx.moveTo(e.touches[0].clientX - canvas.offsetLeft, e.touches[0].clientY - canvas.offsetTop);
});

canvas.addEventListener("touchmove", (e) => {
  if (!isDrawing) return;
  ctx.lineTo(e.touches[0].clientX - canvas.offsetLeft, e.touches[0].clientY - canvas.offsetTop);
  ctx.stroke();
});

canvas.addEventListener("touchend", () => {
  isDrawing = false;
});
