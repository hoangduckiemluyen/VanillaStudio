import type {Rect} from "../Include"

export class ComponentSelection {
    private __Rect      : Rect;
    private __Element  : HTMLElement;

    public constructor (element: HTMLElement) {

        this.__Element = element;
        let tmpRect = this.__Element.getBoundingClientRect();
        this.__Rect = {
            X : Math.round(tmpRect.left),
            Y : Math.round(tmpRect.left),
            W : Math.round(tmpRect.left),
            H : Math.round(tmpRect.left)
        }
    }

    public get() : HTMLElement {
        return this.__Element;
    }

    public getRect() : Rect {
        return this.__Rect;
    }
}