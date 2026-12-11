import { Camera } from "../camera";
import { Viewport } from "./viewport";

export class RenderContext {
	/** Don't alter this directly, instead use setActiveViewport() */
	activeViewport: Viewport | null = null;

	activeCamera(): Camera | null {
		return this.activeViewport?.camera() ?? null;
	}

	setActiveViewport(viewport: Viewport): void {
		this.activeViewport = viewport;
		viewport.activate();
	}
}
