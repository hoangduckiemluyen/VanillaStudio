import type { Rect } from "./Declarations/Base";
import { HandleEvent } from "./HandleEvent";

import { ComponentBox } from "./Panel/ComponentBox";


// --- Global constants --------------------------------------------------------------------------------------------------------
const VANILLA_STUDIO            = document.getElementById("__vanilla_studio__") as HTMLElement;
const COMPONENT_SELECTIONS      = document.querySelectorAll("._component_selection_") as NodeListOf<HTMLElement>;
const DESIGN_DROPZONE           = document.querySelectorAll("#__design__ .item") as NodeListOf<HTMLElement>;

enum ApplicationEvent {
    COMPONENT_DND = "app:component_dnd"
}


// --- Global variables --------------------------------------------------------------------------------------------------------
// let g_CopiedElement     = document.createElement(".dragging-copied") as HTMLElement;


export class Panel {

    private __ComponentDNDEvent : CustomEvent;

    constructor() {
        this.__ComponentDNDEvent = new CustomEvent(ApplicationEvent.COMPONENT_DND);
    }


    public process() : void {
        
        this.componentCopyDND();
    }

    public componentCopyDND() {

        let dragRect : Rect = { X : 0, Y : 0, W : 0, H : 0};
        let dragCopied : HTMLElement;
        let dragging : boolean = false;
        let dropzoneMatched : boolean = false;

        // drag 
        for(let componentSelection of COMPONENT_SELECTIONS){
            
            componentSelection.addEventListener("mousedown", (e)=> {
                if(e.button == 0 && !dragging) {
                    let elementRect = componentSelection.getBoundingClientRect();
                    dragRect = {
                        X :  e.clientX -  Math.floor(elementRect.x),
                        Y :  e.clientY -  Math.floor(elementRect.y),
                        W : Math.floor(elementRect.width),
                        H : Math.floor(elementRect.height),
                    }
                    
                    // create copy 
                    dragCopied = componentSelection.cloneNode(true) as HTMLElement;
                    dragCopied.classList.add("dragging-copied");

                    dragCopied.style.width = `${ dragRect.W}px`;
                    dragCopied.style.height = `${ dragRect.H}px`;
                    dragCopied.style.top = `${ e.clientY - dragRect.Y}px`;
                    dragCopied.style.left = `${ e.clientX -  dragRect.X}px`;
                    VANILLA_STUDIO.appendChild(dragCopied);
                    dragging = true;
                }
            });
        }


        // move 

        document.addEventListener("mousemove", (e)=>{
            if(dragging) {
                dragCopied.style.top = `${ e.clientY - dragRect.Y}px`;
                dragCopied.style.left = `${ e.clientX -  dragRect.X}px`;

                for(let dropzone of DESIGN_DROPZONE) {
                    let dropzoneRect = dropzone.getBoundingClientRect();
                    if( e.clientX - dragRect.X >= dropzoneRect.x && e.clientX - dragRect.X <= dropzoneRect.x + dropzoneRect.width &&
                        e.clientY - dragRect.Y >= dropzoneRect.y && e.clientY - dragRect.Y <= dropzoneRect.y + dropzoneRect.height) 
                    {
                        dropzone.style.border = ` 1px solid orange`;
                        dropzoneMatched = true;
                    }
                    else {
                        dropzone.style.border = `0`;
                        dropzoneMatched = false;
                        console.log("iy")
                    }
                }
            }
        });
        
        // drop
        document.addEventListener("mouseup", (e)=>{
            if(e.button == 0 && dragging) {
                if(!dropzoneMatched) {
                    console.log("ok")
                }
                dragging = false;
            }
        });

    }
}