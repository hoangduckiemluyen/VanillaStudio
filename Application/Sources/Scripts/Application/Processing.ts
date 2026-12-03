import type { Rect } from "./Include";

import      { Renderer, Drawing } from "./Include";



// --- Global constants --------------------------------------------------------------------------------------------------------
const VANILLA_STUDIO    = document.getElementById("__vanilla-studio__") as HTMLElement;
const COMPONENTS        = document.querySelectorAll("#__component_box__ .button") as NodeListOf<HTMLButtonElement>;
const BLOCKS            = document.querySelectorAll(".design-block") as NodeListOf<HTMLElement>;

// --- Global variables --------------------------------------------------------------------------------------------------------
let g_CopiedElement     = document.querySelector(".dragging-copied") as HTMLElement;

// --- Begin: Entry point Function ----------------------------------------------------------------------------------------------------
/**
 * EntryPoint function is application main function, called first and only in EntryPoint.ts file
 * @author Hoangduckiemluyen
 * @returns void
 */
export function entryPoint() : void {


    let insideBox_MouseX    : number    = 0; 
    let insideBox_MouseY    : number    = 0;
    let g_MouseDown         : boolean   = false;
    
    for(let component of COMPONENTS) {
        component.addEventListener("mousedown", (e)=>{
            g_MouseDown = true;
            let componentRect = component.getBoundingClientRect();

            insideBox_MouseX = e.clientX - componentRect.x;
            insideBox_MouseY = e.clientY - componentRect.y;

            g_CopiedElement.classList.add("actived");
            g_CopiedElement.style.width = `${componentRect.width}px`;
            g_CopiedElement.style.height = `${componentRect.height}px`;
            g_CopiedElement.style.top = `${e.clientY - insideBox_MouseY}px`;
            g_CopiedElement.style.left = `${e.clientX - insideBox_MouseX}px`;
        });
    }

    // HTML_CANVAS.addEventListener("mousedown", (e)=>{
    //     let canvasRect = HTML_CANVAS.getBoundingClientRect();
    //     let mouseX = e.clientX - canvasRect.x;
    //     let mouseY = e.clientY - canvasRect.y;

    //     if(rect.x <= mouseX && rect.x + rect.w >= mouseX && rect.y <= mouseY && rect.y + rect.h >= mouseY) {
    //         g_MouseDown = true;
    //         insideBox_MouseX = mouseX - rect.x;
    //         insideBox_MouseY = mouseY - rect.y;
            
    //     }
    // })

    document.addEventListener("mouseup", (e)=>{
        g_MouseDown = false;
        g_CopiedElement.classList.remove("actived");
    })
    
    // let canvasRect = HTML_CANVAS.getBoundingClientRect();

    document.addEventListener("mousemove", (e)=> {
        if(g_MouseDown) {
            console.log(e.clientX)
            g_CopiedElement.style.top = `${e.clientY - insideBox_MouseY}px`;
            g_CopiedElement.style.left = `${e.clientX - insideBox_MouseX}px`;
            // get canvas rect x and y
            // let mouseX = e.clientX - canvasRect.x;
            // let mouseY = e.clientY - canvasRect.y;

            // drag syntax
            // rect.x = mouseX -insideBox_MouseX;
            // rect.y = mouseY - insideBox_MouseY;
        }
    });

    for(let block of BLOCKS) {
        block.addEventListener("mouseup", (e)=>{
            g_MouseDown = false;
            g_CopiedElement.classList.remove("actived");
            console.log(
                "ok"
            )
            block.innerHTML = `
                <div class="design-block component menu horizontal" block-name="block 2">
                                        <div class="list">
                                            <div class="item"><button class="button normal">s</button></div>
                                            <div class="item"><button class="button normal">s</button></div>
                                            <div class="item"><button class="button normal">s</button></div>
                                        </div>
                                    </div>
            `
        })
    }

}
// --- End: Entry point Function ----------------------------------------------------------------------------------------------------
