// --- Include Vanilla Library ---------------------------------------------
import * as VanillaLib from "../../../../Libraries/VanillaLib/VanillaLib";

// --- Include application assets ------------------------------------------
import { HandleEvent } from "./HandleEvent";
import { Panel } from "./Panel";

// --- Begin: Entry point Function ----------------------------------------------------------------------------------------------------
/**
 * EntryPoint function is application main function, called first and only in EntryPoint.ts file
 * @author Hoangduckiemluyen
 * @returns void
 */
export function entryPoint() : void {
    
    new Panel().process();

        let event_1 = new HandleEvent();
        event_1.update = (data)=>{
            console.log(data)
        }
        
}
// --- End: Entry point Function ----------------------------------------------------------------------------------------------------
