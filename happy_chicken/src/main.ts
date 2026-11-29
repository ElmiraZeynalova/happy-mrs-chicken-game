import './style.css'
import { Chicken } from './entities/chicken';
import { Egg } from './entities/egg'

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
const eggs: Egg[] = []

function handleClick(event: PointerEvent) {
  const rect = canvas.getBoundingClientRect();
  const randomX = Math.random() * rect.width;
  const randomY = Math.random() * rect.height;

  const egg = new Egg(ctx!, { x: randomX, y: randomY });
  eggs.push(egg)

  //animation
  //move chicken
  chicken.x = randomX;
  chicken.y = randomY;
}

canvas.addEventListener('click', handleClick)


function gameLoop() {
  ctx?.clearRect(0, 0, canvas.width, canvas.height);

  eggs.forEach(egg => egg.draw())
  chicken.draw();

  requestAnimationFrame(gameLoop);
}

gameLoop();