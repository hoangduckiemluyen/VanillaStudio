import { PollEvent } from "./Declarations/PollEvent"

const EVENT_TYPE : string = "applicaiton:event_";

export class HandleEvent {

    public static s_HandleEventOrder : number = 0;
    
    protected __CustomEvent : CustomEvent;
    protected __EventName   : string;

    constructor(){

        this.__EventName    = EVENT_TYPE + HandleEvent.s_HandleEventOrder;
        this.__CustomEvent  = new CustomEvent(this.__EventName);

        // --- Click ------------------------------------------------------
        document.addEventListener("click", (e)=>{ 
            if (e.button == 0) this.pollEvent(PollEvent.MOUSECLICK.LEFT); 
            else if (e.button == 1) this.pollEvent(PollEvent.MOUSECLICK.MIDDLE);
            else if (e.button == 2) this.pollEvent(PollEvent.MOUSECLICK.RIGHT);
        });

        // --- Mouse up ------------------------------------------------------
        document.addEventListener("mouseup", (e)=>{ 
            if (e.button == 0) this.pollEvent(PollEvent.MOUSEUP.LEFT); 
            else if (e.button == 1) this.pollEvent(PollEvent.MOUSEUP.MIDDLE);
            else if (e.button == 2) this.pollEvent(PollEvent.MOUSEUP.RIGHT);
        });

        // --- Mouse down ----------------------------------------------------
        document.addEventListener("mousedown",(e)=>{ 
            if (e.button == 0) this.pollEvent(PollEvent.MOUSEDOWN.LEFT); 
            else if (e.button == 1) this.pollEvent(PollEvent.MOUSEDOWN.MIDDLE);
            else if (e.button == 2) this.pollEvent(PollEvent.MOUSEDOWN.RIGHT);
        });

        // --- Mouse move ----------------------------------------------------
        document.addEventListener("mousemove", ()=>{ this.pollEvent(PollEvent.MOUSEMOVE); });

        // --- Update --------------------------------------------------------
        document.addEventListener(this.__EventName, this.callingUpdate.bind(this));
    }


    private callingUpdate(e : any) : void { this.update(e.detail); }


    public setData(data : any) {
        this.__CustomEvent = new CustomEvent(this.__EventName,{ detail : data });
        document.dispatchEvent(this.__CustomEvent);
    }

    

    public pollEvent(event : any) : void {}
    public update   (data : any) : void {}
    public getEvent () : CustomEvent { return this.__CustomEvent; }
    public getType  () : string { return this.__EventName; }
}