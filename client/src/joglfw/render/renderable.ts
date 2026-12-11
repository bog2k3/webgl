import { RenderContext } from "./render-context";

export interface IRenderable {
	render(context: RenderContext): void;
}

export function isRenderable(x: any): x is IRenderable {
	return x && typeof x.render === "function";
}