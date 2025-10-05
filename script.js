const dot = document.createElement("div");
dot.classList.add("cursor-dot");
document.body.appendChild(dot);

const circle = document.createElement("div");
circle.classList.add("cursor-circle");
document.body.appendChild(circle);

let mouseX = 0, mouseY = 0;
let circleX = 0, circleY = 0;

// Move dot instantly
document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.left = mouseX + "px";
  dot.style.top = mouseY + "px";
});

// Smoothly move circle
function animate() {
  circleX += (mouseX - circleX) * 0.07;
  circleY += (mouseY - circleY) * 0.07;
  circle.style.left = circleX + "px";
  circle.style.top = circleY + "px";
  requestAnimationFrame(animate);
}
animate();