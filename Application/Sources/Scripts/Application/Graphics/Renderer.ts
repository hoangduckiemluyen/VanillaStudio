import { Drawing } from "./Drawing";
import { ContextType, type Rect }    from "./Include";

const HTML_CANVAS_TAG = "canvas";

export class Renderer {

    private __Canvas            : HTMLCanvasElement;
    private __CanvasWrapper     : HTMLElement;
    private __Context2D         : CanvasRenderingContext2D;
    private __Drawing           : Drawing;
    private __LastTime          : number;

    constructor(canvas : HTMLCanvasElement, canvasWrapper : HTMLElement) {

        // Definition
        this.__Canvas               = canvas ? canvas : document.createElement(HTML_CANVAS_TAG) as HTMLCanvasElement;
        this.__CanvasWrapper        = canvasWrapper;
        this.__Context2D            = this.__Canvas.getContext(ContextType._2D) as CanvasRenderingContext2D;
        this.__Drawing              = new Drawing();
        this.__LastTime             = 0;
        this.update();
        requestAnimationFrame(this.drawingLoop.bind(this));
    }

    public clear() {
        this.__Context2D.clearRect(0, 0, this.__Canvas.width, this.__Canvas.height);
    }

    // --- public method ----------------------------------------------------------------------
    public addDrawing(drawing : Drawing) : void {
        this.__Drawing = drawing;
    }     

    public getContext2D() : CanvasRenderingContext2D {
        return this.__Context2D;
    }

    public renderUpdate() : void { };

    private drawingLoop(timestamp : number) : void {
        const deltaTime = timestamp - this.__LastTime;
        this.__LastTime = timestamp;
        console.log(timestamp)

        this.renderUpdate();
        requestAnimationFrame(this.drawingLoop.bind(this));
    }

    private update() : void {

        if(this.__Canvas && this.__CanvasWrapper) {
            new ResizeObserver((entries)=>{
                for(let entry of entries) {
                    this.__Canvas.setAttribute("width", `${ Math.floor(entry.contentRect.width) }px`);
                    this.__Canvas.setAttribute("height", `${ Math.floor(entry.contentRect.height) }px`);
                    this.__Drawing.setContext2D(this.__Context2D);
                }
            }).observe(this.__CanvasWrapper);
        }
    }
}

