
const EVENT_TYPE : string = "applicaiton:event_";

export class HandleEvent {

    public static s_HandleEventOrder : number = 0;
    
    protected __CustomEvent : CustomEvent;
    protected __EventName   : string;

    constructor(){

        this.__EventName    = EVENT_TYPE + HandleEvent.s_HandleEventOrder;
        this.__CustomEvent  = new CustomEvent(this.__EventName);

        document.addEventListener("click", ()=>{
            this.setData("hellos");
        });

        document.addEventListener(this.__EventName, this.callingUpdate.bind(this));
    }


    public setData(data : any) {
        this.__CustomEvent = new CustomEvent(this.__EventName,{ detail : data });
        document.dispatchEvent(this.__CustomEvent);
    }

    public callingUpdate(e : any) : void {
        this.update(e.detail);
    }

    public update(data : any) : void {
    }


    public getEvent() : CustomEvent {
        return this.__CustomEvent;
    }

    public getType() : string {

        return this.__EventName
    }
}