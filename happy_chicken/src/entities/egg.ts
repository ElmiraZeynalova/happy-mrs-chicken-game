export class Egg {
    ctx: CanvasRenderingContext2D
    x: number
    y: number
    scale: number

    constructor(
        ctx: CanvasRenderingContext2D,
        pos: { x: number; y: number },
        scale = 0.15
    ) {
        this.ctx = ctx
        this.x = pos.x
        this.y = pos.y
        this.scale = scale
    }

    draw(): void {
        const s = this.scale;

        this.ctx.beginPath();
        this.ctx.lineWidth = 2;

        this.ctx.moveTo(this.x - 60 * s, this.y - 55 * s);

        // top
        this.ctx.quadraticCurveTo(
            this.x,
            this.y - 155 * s,
            this.x + 60 * s,
            this.y - 55 * s
        );

        // right side
        this.ctx.quadraticCurveTo(
            this.x + 100 * s,
            this.y + 25 * s,
            this.x + 70 * s,
            this.y + 75 * s
        );

        // bottom
        this.ctx.quadraticCurveTo(
            this.x,
            this.y + 155 * s,
            this.x - 70 * s,
            this.y + 75 * s
        );

        // left side
        this.ctx.quadraticCurveTo(
            this.x - 100 * s,
            this.y + 25 * s,
            this.x - 60 * s,
            this.y - 55 * s
        );

        this.ctx.closePath();

        this.ctx.fillStyle = "#e3dbb8";
        this.ctx.fill();
        this.ctx.stroke();
    }
}