import './style.css'

const canvas = document.getElementById("canvas") as HTMLCanvasElement
const ctx = canvas.getContext("2d");

function handleClick(event: PointerEvent) {
  const rect = canvas.getBoundingClientRect();
  console.log("click", rect)
  console.log("x:", event.clientX, "y: ", event.clientY)

}
canvas.addEventListener('click', handleClick)
