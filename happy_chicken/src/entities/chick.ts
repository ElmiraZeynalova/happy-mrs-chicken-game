export class Chick {
    ctx: CanvasRenderingContext2D
    x: number
    y: number

    constructor(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }) {
        this.ctx = ctx
        this.x = pos.x
        this.y = pos.y
    }

    drawChick(): void {
        // this.ctx.
    }
}