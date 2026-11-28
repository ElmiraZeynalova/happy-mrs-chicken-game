import './style.css'
import { Chicken } from './entities/chicken';

const canvas = document.getElementById("canvas") as HTMLCanvasElement
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

const rect = canvas.getBoundingClientRect();
const chicken = new Chicken(ctx!, { x: rect.width / 2, y: rect.height / 2 })
chicken.draw()

function handleClick(event: PointerEvent) {
  const rect = canvas.getBoundingClientRect();
  console.log("click", rect)
  console.log("x:", event.clientX, "y: ", event.clientY)
  chicken.x = event.clientX
  chicken.y = event.clientY
}

canvas.addEventListener('click', handleClick)


function gameLoop() {
  console.log("loop")
  ctx?.clearRect(0, 0, canvas.width, canvas.height);

  chicken.draw();

  requestAnimationFrame(gameLoop);
}

//gameLoop();