import './style.css';
import { Chicken } from './entities/chicken';
import { Egg } from './entities/egg';
import { createStartButton } from './ui/startButton';
import { createSoundButtons } from './ui/soundButton';
import { createGameLoop } from './gameLoop';
import { createScoreCounter } from './ui/scoreCounter'

const canvas = document.getElementById('canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const audioPlayer = document.getElementById('audioPlayer') as HTMLAudioElement;

const chicken = new Chicken(ctx, {
  x: canvas.width / 2,
  y: canvas.height / 2,
});

const eggs: Egg[] = [];

const game = createGameLoop(ctx, canvas, chicken, eggs);
const { scoreCounter, changeScore } = createScoreCounter();

const startButton = createStartButton();
const { playButton, pauseButton } = createSoundButtons(audioPlayer);

let isGameStarted = false;

startButton.addEventListener('click', () => {
  if (isGameStarted) return;

  isGameStarted = true;

  audioPlayer.volume = 0.3;

  audioPlayer.play().catch(console.error);

  game.start();

  startButton.style.visibility = 'hidden';
  scoreCounter.style.visibility = 'visible';
  playButton.style.visibility = 'visible';
  pauseButton.style.visibility = 'hidden';

});

function handleClick() {
  if (!isGameStarted) return;

  const egg = new Egg(ctx, {
    x: chicken.x,
    y: chicken.y
  });

  eggs.push(egg);

  const rect = canvas.getBoundingClientRect();
  const radius = chicken.radius;

  const randomX = radius + Math.random() * (rect.width - radius * 2);
  const randomY = radius + Math.random() * (rect.height - radius * 2);

  chicken.x = randomX;
  chicken.y = randomY;

  changeScore(eggs.length);
}

canvas.addEventListener('click', handleClick);