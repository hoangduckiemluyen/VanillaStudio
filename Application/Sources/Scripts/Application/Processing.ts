import type { Rect } from "./Include";

import      { Renderer, Drawing } from "./Include";



// --- Global constants --------------------------------------------------------------------------------------------------------
const HTML_CANVAS          = document.getElementById("__renderer__") as HTMLCanvasElement;
const HTML_CANVAS_WRAPPER  = document.getElementById("__renderer_wrapper__") as HTMLElement ;

// --- Global variables --------------------------------------------------------------------------------------------------------


// --- Begin: Entry point Function ----------------------------------------------------------------------------------------------------
/**
 * EntryPoint function is application main function, called first and only in EntryPoint.ts file
 * @author Hoangduckiemluyen
 * @returns void
 */
export function entryPoint() : void {

    // let renderer    = new Renderer(HTML_CANVAS, HTML_CANVAS_WRAPPER);
    // let draw        = new Drawing();
    // let rect : Rect = {
    //     x : 50,
    //     y : 50,
    //     w : 300,
    //     h : 200,
    // }

    // renderer.addDrawing(draw);

    // renderer.renderUpdate = () => {
    //     renderer.getContext2D().setTransform(1, 0, 0, 1, 0, 0)
    //     renderer.clear();
    //     renderer.clear();
    //     draw.fillRect(rect);

    
    // }

    // let insideBox_MouseX    : number    = 0; 
    // let insideBox_MouseY    : number    = 0;
    // let g_Status            : boolean   = false;

    // HTML_CANVAS.addEventListener("mousedown", (e)=>{
    //     let canvasRect = HTML_CANVAS.getBoundingClientRect();
    //     let mouseX = e.clientX - canvasRect.x;
    //     let mouseY = e.clientY - canvasRect.y;

    //     if(rect.x <= mouseX && rect.x + rect.w >= mouseX && rect.y <= mouseY && rect.y + rect.h >= mouseY) {
    //         g_Status = true;
    //         insideBox_MouseX = mouseX - rect.x;
    //         insideBox_MouseY = mouseY - rect.y;
            
    //     }
    // })

    // HTML_CANVAS.addEventListener("mouseup", (e)=>{
    //     g_Status = false;
    // })
    
    // let canvasRect = HTML_CANVAS.getBoundingClientRect();

    // HTML_CANVAS.addEventListener("mousemove", (e)=> {
    //     if(g_Status) {

    //         // get canvas rect x and y
    //         let mouseX = e.clientX - canvasRect.x;
    //         let mouseY = e.clientY - canvasRect.y;

    //         // drag syntax
    //         rect.x = mouseX -insideBox_MouseX;
    //         rect.y = mouseY - insideBox_MouseY;
    //     }
    // })

}
// --- End: Entry point Function ----------------------------------------------------------------------------------------------------
