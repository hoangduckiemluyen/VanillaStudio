
// ----- renderer ---------------------------------------------------------------------------------------------------------------
function rendererResizing(element : HTMLElement, elementWrapper : HTMLElement) {
    
    new ResizeObserver((entries)=>{
        for(let entry of entries) {
            element.setAttribute("width", `${ Math.floor(entry.contentRect.width) }px`);
            element.setAttribute("height", `${ Math.floor(entry.contentRect.height) }px`);
        }
    }).observe(elementWrapper);
}