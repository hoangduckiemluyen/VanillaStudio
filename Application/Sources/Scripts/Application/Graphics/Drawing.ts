import type { Rect } from "./Include";

import { ContextType } from "./Include";
// import { Drawing2D } from "./Drawing/Drawing2D"

const HTML_CANVAS_TAG = "canvas";

export class Drawing {

    public static readonly Rect : Rect;
    
    protected __Context2D : CanvasRenderingContext2D;

    constructor() {

        this.__Context2D = document.createElement(HTML_CANVAS_TAG).getContext(ContextType._2D) as CanvasRenderingContext2D;
    }

    public fillRect(rect : Rect) {
        this.__Context2D.fillStyle = "#3498db";
        this.__Context2D.fillRect(rect.x, rect.y, rect.w, rect.h);

        // this.__Context2D.beginPath();
        // this.__Context2D.arc(230, 70, 40, 0, Math.PI * 2);
        // this.__Context2D.fillStyle = "#e74c3c";
        // this.__Context2D.fill();

        // this.__Context2D.beginPath();
        // this.__Context2D.moveTo(30, 160);
        // this.__Context2D.lineTo(350, 210);
        // this.__Context2D.strokeStyle = "#2ecc71";
        // this.__Context2D.lineWidth = 4;
        // this.__Context2D.stroke();
    }

    public setContext2D(context: CanvasRenderingContext2D) : void {
        this.__Context2D = context;
    }

}