import { afterEach, expect, test, vi } from "vitest";
import { softwareRendering } from "@sharadox/micael-pires-web-application/utility/software-rendering";

const DEBUG = { UNMASKED_RENDERER_WEBGL: 0x9246 };

/** A WebGL context whose renderer reads `renderer`, through the debug extension when `debug`. */
function stubWebGl(renderer: string | null, debug = true) {
  const loseContext = vi.fn();
  const context =
    renderer === null
      ? null
      : {
          RENDERER: 0x1f01,
          getExtension: (name: string) =>
            name === "WEBGL_debug_renderer_info"
              ? debug
                ? DEBUG
                : null
              : name === "WEBGL_lose_context"
                ? { loseContext }
                : null,
          getParameter: (parameter: number) =>
            parameter === DEBUG.UNMASKED_RENDERER_WEBGL ? renderer : debug ? "WebKit WebGL" : renderer,
        };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context as unknown as RenderingContext);
  return loseContext;
}

afterEach(() => vi.restoreAllMocks());

test("a graphics card draws in hardware, and the test context is let go at once", () => {
  const loseContext = stubWebGl("ANGLE (Apple, ANGLE Metal Renderer: Apple M2, Unspecified Version)");
  expect(softwareRendering()).toBe(false);
  expect(loseContext).toHaveBeenCalledOnce();
});

test("SwiftShader, llvmpipe and other software renderers draw on the processor", () => {
  for (const renderer of [
    "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)",
    "llvmpipe (LLVM 15.0.7, 256 bits)",
    "Microsoft Basic Render Driver",
    "Software Rasterizer",
  ]) {
    stubWebGl(renderer);
    expect(softwareRendering(), renderer).toBe(true);
  }
});

test("without the debug extension it reads the plain renderer name", () => {
  stubWebGl("Google SwiftShader", false);
  expect(softwareRendering()).toBe(true);
});

test("no WebGL at all is not software rendering: the scene shows its own fallback", () => {
  stubWebGl(null);
  expect(softwareRendering()).toBe(false);
});
