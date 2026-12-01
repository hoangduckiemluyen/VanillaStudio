import * as Decl from "./Declaration";

const MENUS             : NodeListOf<HTMLElement> = document.querySelectorAll(".component.menu");
const TREES             : NodeListOf<HTMLElement> = document.querySelectorAll(".component.tree");
const SELECTS           : NodeListOf<HTMLElement> = document.querySelectorAll(".component.select");
const TEXTBOXS          : NodeListOf<HTMLElement> = document.querySelectorAll(".component.textbox");
const TABS              : NodeListOf<HTMLElement> = document.querySelectorAll(".component.tab");
const TOASTS            : NodeListOf<HTMLElement> = document.querySelectorAll(".component.toasts");
const MODALS            : NodeListOf<HTMLElement> = document.querySelectorAll(".component.modal");
const RADIO_BUTTONS     : NodeListOf<HTMLElement> = document.querySelectorAll(".radio-buttons");
const RENDERER          : HTMLCanvasElement       = document.getElementById  ("__renderer__")           as HTMLCanvasElement;
const RENDERER_WRAPPER  : HTMLCanvasElement       = document.getElementById  ("__renderer_wrapper__")   as HTMLCanvasElement;

// ----- Calling functions ------------------------------------------------------------------------------------------------
MENUS.forEach           ( element => { menu             (element); });
TREES.forEach           ( element => { tree             (element); });
SELECTS.forEach         ( element => { select           (element); });
TEXTBOXS.forEach        ( element => { textbox          (element); });
TABS.forEach            ( element => { tab              (element); });
TOASTS.forEach          ( element => { toast            (element); });
MODALS.forEach          ( element => { modal            (element); });
RADIO_BUTTONS.forEach   ( element => { radioButtons     (element); });

// ----- Menu ---------------------------------------------------------------------------------------------------------------
function menu(menuElement : HTMLElement) : void {

    const overlay : HTMLElement = menuElement.querySelector(":scope > .overlay") as HTMLElement;
    const buttons  : NodeListOf<HTMLButtonElement> = menuElement.querySelectorAll(":scope > .list > .item > .button");

    overlay?.addEventListener("click", ()=>{
        buttons.forEach((field)=>{
            field.classList.remove("actived");
        });
    });
    
    buttons.forEach((field)=>{
        field.addEventListener("click", () => {
            
            if(!field.classList.contains("actived")){
                buttons.forEach((field)=>{
                    field.classList.remove("actived");
                });
                field.classList.add("actived");
            }
            else {
                field.classList.remove("actived");
            }
        })
    });
}

// ----- Radio Buttons -----------------------------------------------------------------------------------------------------
function radioButtons(containerElement : HTMLElement) : void {
    let fields = containerElement.querySelectorAll(":scope > .list > .item > .button");

    fields.forEach(field => {
        field.addEventListener("click", ()=>{

            if(!field.classList.contains("actived")){
                fields.forEach(field => {
                    field.classList.remove("actived");
                });
                field.classList.add("actived");
            }
        });
    });
}

// ----- Tree ---------------------------------------------------------------------------------------------------------------
function tree(element : HTMLElement) : void {
    let folders    : NodeListOf<HTMLButtonElement> = element.querySelectorAll(".button.folder");
    let files      : NodeListOf<HTMLButtonElement> = element.querySelectorAll(".button.file");

    folders.forEach(folder => {
        folder.addEventListener(Decl.Event.CLICK, ()=>{
            if(folder.classList.contains(Decl.HTML_Class.ACTIVED)) folder.classList.remove(Decl.HTML_Class.ACTIVED); 
            else folder.classList.add(Decl.HTML_Class.ACTIVED);
        });
    });

    files.forEach(file => {
        file.addEventListener(Decl.Event.CLICK, ()=>{
            files.forEach(file=>{
                file.classList.remove(Decl.HTML_Class.ACTIVED);
            });
            file.classList.add(Decl.HTML_Class.ACTIVED);
        });
    });
}

// ----- Select ---------------------------------------------------------------------------------------------------------------
function select(element : HTMLElement) : void {

    let overlay     : HTMLElement                   = element.querySelector     (":scope > .overlay")           as HTMLElement;
    let selected    : HTMLButtonElement             = element.querySelector     (":scope > .button")            as HTMLButtonElement;
    let data        : HTMLInputElement              = element.querySelector     (":scope > .data")              as HTMLInputElement;
    let options     : NodeListOf<HTMLButtonElement> = element.querySelectorAll  (":scope > .dropdown .button")  as NodeListOf<HTMLButtonElement>;

    // overlay ------------------------------------------
    overlay.addEventListener(Decl.Event.CLICK, ()=>{
        selected.classList.remove(Decl.HTML_Class.ACTIVED);
    });

    // selected -----------------------------------------
    selected.addEventListener("click", ()=>{
        if(!selected.classList.contains("actived")) {
            selected.classList.add("actived");
        }
        else {
            selected.classList.remove("actived");
        }
    });

    // option & data -----------------------------------------
    options.forEach(option => {
        option.addEventListener("click", ()=> {
            data.value = option.value;
            selected.classList.remove("actived");
            selected.textContent = option.textContent;
        }); 
    });
}

// ----- Textbox ---------------------------------------------------------------------------------------------------------------
function textbox(element : HTMLElement) : void {
    let overlay     : HTMLDivElement    = element.querySelector(":scope > .overlay")        as HTMLDivElement;
    let input       : HTMLDivElement    = element.querySelector(":scope > .input")          as HTMLDivElement;
    let inputMain   : HTMLInputElement  = element.querySelector(":scope > .input > .main")  as HTMLInputElement;
    let data        : HTMLInputElement  = element.querySelector(":scope > .data")           as HTMLInputElement;

    // input focus -------------------------------------------------------------------
    input.addEventListener("mouseup", (e)=>{
        e.preventDefault();
        inputMain.focus();
        element.classList.add("actived");
    });

    // input main --------------------------------------------------------------------
    inputMain.addEventListener("input", ()=>{ data.value = inputMain.textContent; });
    inputMain.addEventListener("focus", ()=>{ element.classList.add("actived"); });
    inputMain.addEventListener("blur",  ()=>{ element.classList.remove("actived"); });

    // overlay -----------------------------------------------------------------------
    overlay.addEventListener("click", ()=>{
        element.classList.remove("actived");
    });
}

// ----- Tab ---------------------------------------------------------------------------------------------------------------
function tab(element : HTMLElement) : void {
    let headerButtons   : NodeListOf<HTMLButtonElement> = element.querySelectorAll(":scope > .header > .button")    as NodeListOf<HTMLButtonElement>;
    let bodyWrappers    : NodeListOf<HTMLDivElement>    = element.querySelectorAll(":scope > .body > .wrapper")     as NodeListOf<HTMLDivElement>;
    
    headerButtons.forEach(headerButton=>{
        headerButton.addEventListener("click", ()=>{
            headerButtons.forEach(headerButton=>{
                headerButton.classList.remove("actived");
            })
            headerButton.classList.add("actived");
        });
    });
}

// ----- Modal ---------------------------------------------------------------------------------------------------------------
function modal(element : HTMLElement) : void {
    let cancels     : NodeListOf<HTMLButtonElement>  = element.querySelectorAll(":scope .cancel")    as NodeListOf<HTMLButtonElement>;
    let overlay     : HTMLDivElement                 = element.querySelector(":scope > .overlay")    as HTMLDivElement;

    // cancel ------------------------------------------------------------
    cancels.forEach(cancel => {
        cancel.addEventListener("click", ()=>{
            element.classList.remove("actived");
        });
    });

    // overlay ------------------------------------------------------------
    overlay.addEventListener("click", ()=>{
        element.classList.remove("actived");
    });
}

// ----- Toast ---------------------------------------------------------------------------------------------------------------
function toast(element : HTMLElement) : void {
    let items       : NodeListOf<HTMLElement>   = element.querySelectorAll(":scope > .list > .item")        as NodeListOf<HTMLElement>;

    // loop items ---------------------------------------------
    items.forEach(item=>{
        let closeButton : HTMLButtonElement = item.querySelector(":scope .toast .close")    as HTMLButtonElement;
        let progressBar : HTMLDivElement    = item.querySelector(":scope .toast .progress") as HTMLDivElement;

        // close button ---------------------------------------------
        closeButton.addEventListener("click",()=>{
            item.remove();
        });

        // auto close -----------------------------------------------
        let seconds     : number = 5;

        progressBar.style.transition    = `width ${seconds}s linear`;

        setTimeout(()=>{ progressBar.style.width = "100%"; }, 0 );

        setTimeout(()=>{
            item.remove();
        }, seconds * 1000);
    });
}

