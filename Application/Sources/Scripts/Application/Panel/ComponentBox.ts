import type { Rect } from "./Include";

import { ComponentSelection } from "./ComponentBox/ComponentSelection";

export class ComponentBox {

    private __Components : NodeListOf<HTMLElement>;

    constructor (componentSelections : NodeListOf<HTMLElement>) {
        this.__Components = componentSelections;
    }

    public getComponents() : NodeListOf<HTMLElement> {
        return this.__Components;
    }
    
    public eventMouseDown(element : HTMLElement) : Rect {
        let tmpRect : Rect = { X : 0, Y : 0, W : 0, H : 0 };
        let componentRect = element.getBoundingClientRect();

        tmpRect.X = Math.floor(componentRect.x);
        tmpRect.Y = Math.floor(componentRect.y);
        tmpRect.W = Math.floor(componentRect.width);
        tmpRect.H = Math.floor(componentRect.height);

        return tmpRect;
    }

}