/** Renderer names of WebGL drawn on the processor instead of a graphics card. */
const SOFTWARE = /swiftshader|llvmpipe|softpipe|software|basic render driver/i;

/**
 * Whether this browser draws WebGL on the processor (no graphics card, or one it refuses): a scene that animates every
 * frame then keeps the processor busy and the page slow, so the 3D logo is better left out. False without WebGL.
 *
 * @example
 * if (!softwareRendering()) startScene();
 */
export function softwareRendering(): boolean {
  const context = document.createElement("canvas").getContext("webgl");
  if (!context) return false;
  const debug = context.getExtension("WEBGL_debug_renderer_info");
  const renderer = String(context.getParameter(debug ? debug.UNMASKED_RENDERER_WEBGL : context.RENDERER));
  context.getExtension("WEBGL_lose_context")?.loseContext();
  return SOFTWARE.test(renderer);
}
