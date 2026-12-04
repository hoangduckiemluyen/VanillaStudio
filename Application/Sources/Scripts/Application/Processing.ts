// --- Include Vanilla Library ---------------------------------------------
import * as VanillaLib from "../../../../Libraries/VanillaLib/VanillaLib";

// --- Include application assets ------------------------------------------
import { Panel } from "./Panel";

// --- Begin: Entry point Function ----------------------------------------------------------------------------------------------------
/**
 * EntryPoint function is application main function, called first and only in EntryPoint.ts file
 * @author Hoangduckiemluyen
 * @returns void
 */
export function entryPoint() : void {
    
    new Panel().process();

}
// --- End: Entry point Function ----------------------------------------------------------------------------------------------------
