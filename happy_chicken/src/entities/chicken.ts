export class Chicken {
    ctx: CanvasRenderingContext2D
    radius = 20
    x: number
    y: number

    constructor(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }) {
        this.ctx = ctx
        this.x = pos.x
        this.y = pos.y
    }

    draw(): void {
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
        this.ctx.stroke();
        this.ctx.fillStyle = "green";
        this.ctx.fill();
    }


}

