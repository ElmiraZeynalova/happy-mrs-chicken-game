import { Chicken } from './entities/chicken';
import { Egg } from './entities/egg';

export function createGameLoop(
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    chicken: Chicken,
    eggs: Egg[]
) {
    let animationId: number | null = null;

    function gameLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        eggs.forEach(egg => egg.draw());
        chicken.draw();

        animationId = requestAnimationFrame(gameLoop);
    }

    function start() {
        if (animationId !== null) return;

        gameLoop();
    }

    function stop() {
        if (animationId === null) return;

        cancelAnimationFrame(animationId);
        animationId = null;
    }

    return { start, stop };
}