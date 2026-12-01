export class Renderer {

    private __RendererElement : HTMLCanvasElement;

    constructor(htmlCanvasElement : HTMLCanvasElement) {
        this.__RendererElement = htmlCanvasElement ? htmlCanvasElement : document.createElement("canvas");
    }
        
}