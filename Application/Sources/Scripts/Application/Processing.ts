import type { Rect } from "./Include";

import      { Renderer, Drawing } from "./Include";



// --- Global constants --------------------------------------------------------------------------------------------------------
const HTML_CANVAS          = document.getElementById("__renderer__") as HTMLCanvasElement;
const HTML_CANVAS_WRAPPER  = document.getElementById("__renderer_wrapper__") as HTMLElement ;

// --- Global variables --------------------------------------------------------------------------------------------------------


// --- Entry point Function ----------------------------------------------------------------------------------------------------
/**
 * EntryPoint function is application main function, called first and only in EntryPoint.ts file
 * @author Hoangduckiemluyen
 * @returns void
 */
export function entryPoint() : void {

    let renderer    = new Renderer(HTML_CANVAS, HTML_CANVAS_WRAPPER);
    let draw        = new Drawing();
    let rect : Rect = {
        x : 50,
        y : 50,
        w : 300,
        h : 200,
    }

    renderer.addDrawing(draw);

    renderer.renderUpdate = () => {

        renderer.clear();
        draw.fillRect(rect);

    
    }

    

    HTML_CANVAS.addEventListener("click", ()=>{
        rect.x = 300;
    })

    


}

