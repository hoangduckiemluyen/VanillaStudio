import { ComponentBox } from "./Panel/ComponentBox";


// --- Global constants --------------------------------------------------------------------------------------------------------
const VANILLA_STUDIO            = document.getElementById("__vanilla-studio__") as HTMLElement;
const COMPONENT_SELECTIONS      = document.querySelectorAll("#__component_box__ .button") as NodeListOf<HTMLButtonElement>;
const BLOCKS                    = document.querySelectorAll(".design-block") as NodeListOf<HTMLElement>;

// --- Global variables --------------------------------------------------------------------------------------------------------
// let g_CopiedElement     = document.createElement(".dragging-copied") as HTMLElement;


export class Panel {
    private __ComponentBox : ComponentBox;

    constructor() {
        this.__ComponentBox = new ComponentBox(COMPONENT_SELECTIONS);
    }

    public process() : void {
        
        // document.addEventListener("click") 
    }
}