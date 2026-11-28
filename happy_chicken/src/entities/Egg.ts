export class Egg {
    ctx: CanvasRenderingContext2D
    x: number
    y: number

    constructor(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }) {
        this.ctx = ctx
        this.x = pos.x
        this.y = pos.y
    }

    drawEgg(): void {
        // this.ctx.
    }
}
