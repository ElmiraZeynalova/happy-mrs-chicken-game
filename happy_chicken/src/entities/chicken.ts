
export class Chicken {
    ctx: CanvasRenderingContext2D
    radius = 30
    x: number
    y: number

    constructor(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }) {
        this.ctx = ctx
        this.x = pos.x
        this.y = pos.y
    }

    draw(): void {
        const s = this.radius / 20;

        // Comb
        this.ctx.beginPath();

        this.ctx.moveTo(this.x - 11 * s, this.y - 18 * s);

        this.ctx.quadraticCurveTo(
            this.x - 15 * s, this.y - 25 * s,
            this.x - 9 * s, this.y - 28 * s
        );

        this.ctx.quadraticCurveTo(
            this.x - 3 * s, this.y - 29 * s,
            this.x - 2 * s, this.y - 27 * s
        );

        this.ctx.quadraticCurveTo(
            this.x + 5 * s, this.y - 35 * s,
            this.x + 8 * s, this.y - 24 * s
        );

        this.ctx.quadraticCurveTo(
            this.x + 18 * s, this.y - 25 * s,
            this.x + 12 * s, this.y - 15 * s
        );

        this.ctx.closePath();

        this.ctx.fillStyle = "red";
        this.ctx.fill();

        this.ctx.lineWidth = 2 * s;
        this.ctx.strokeStyle = "black";
        this.ctx.stroke();

        // Tail
        this.ctx.beginPath();

        this.ctx.moveTo(this.x + 20 * s, this.y - 5 * s);

        this.ctx.quadraticCurveTo(
            this.x + 29 * s, this.y - 14 * s,
            this.x + 28 * s, this.y - 5 * s
        );

        this.ctx.quadraticCurveTo(
            this.x + 36 * s, this.y - 1 * s,
            this.x + 28 * s, this.y + 2 * s
        );

        this.ctx.quadraticCurveTo(
            this.x + 30 * s, this.y + 8 * s,
            this.x + 26 * s, this.y + 8 * s
        );

        this.ctx.quadraticCurveTo(
            this.x + 19 * s, this.y + 3 * s,
            this.x + 20 * s, this.y
        );

        this.ctx.closePath();

        this.ctx.fillStyle = "#fce303";
        this.ctx.fill();

        this.ctx.lineWidth = 2 * s;
        this.ctx.strokeStyle = "black";
        this.ctx.stroke();

        // Beak
        this.ctx.beginPath();

        this.ctx.moveTo(this.x - 17 * s, this.y - 10 * s);
        this.ctx.lineTo(this.x - 33 * s, this.y);
        this.ctx.lineTo(this.x - 18 * s, this.y + 8 * s);
        this.ctx.closePath();

        this.ctx.moveTo(this.x - 17 * s, this.y);
        this.ctx.lineTo(this.x - 33 * s, this.y);

        this.ctx.fillStyle = "#c2aa42";
        this.ctx.fill();

        this.ctx.lineWidth = 1.5 * s;
        this.ctx.strokeStyle = "black";
        this.ctx.stroke();

        // Legs
        this.ctx.lineWidth = 2 * s;
        this.ctx.strokeStyle = "black";

        // Left leg
        this.ctx.beginPath();
        this.ctx.moveTo(this.x - 10 * s, this.y + 18 * s);
        this.ctx.lineTo(this.x - 10 * s, this.y + 33 * s);
        this.ctx.moveTo(this.x - 10 * s, this.y + 25 * s);
        this.ctx.lineTo(this.x - 15 * s, this.y + 30 * s);
        this.ctx.moveTo(this.x - 10 * s, this.y + 25 * s);
        this.ctx.lineTo(this.x - 5 * s, this.y + 30 * s);
        this.ctx.stroke();

        // Right leg
        this.ctx.beginPath();
        this.ctx.moveTo(this.x + 10 * s, this.y + 18 * s);
        this.ctx.lineTo(this.x + 10 * s, this.y + 33 * s);
        this.ctx.moveTo(this.x + 10 * s, this.y + 25 * s);
        this.ctx.lineTo(this.x + 5 * s, this.y + 30 * s);
        this.ctx.moveTo(this.x + 10 * s, this.y + 25 * s);
        this.ctx.lineTo(this.x + 15 * s, this.y + 30 * s);
        this.ctx.stroke();

        // Body
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

        this.ctx.fillStyle = "#fce303";
        this.ctx.fill();

        this.ctx.lineWidth = 2 * s;
        this.ctx.strokeStyle = "black";
        this.ctx.stroke();

        // Eye
        this.ctx.beginPath();
        this.ctx.arc(
            this.x - 8 * s,
            this.y - 6 * s,
            this.radius / 6,
            0,
            Math.PI * 2
        );

        this.ctx.fillStyle = "black";
        this.ctx.fill();
    }
}

