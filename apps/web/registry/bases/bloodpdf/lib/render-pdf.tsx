import { createEngine } from "bloodpdf";
import type {
  BloodPdfEngine,
  FontInput,
  RenderDetailedResult,
  RenderOptions,
  WasmSource,
} from "bloodpdf";
import type { ReactElement } from "react";

/**
 * bloodpdf sizes a column flexbox by adding up the widths of its inline
 * children, which starves sibling columns and wraps their text early.
 * Blockifying the direct children, as browsers do, gives the correct width.
 */
const BASE_CSS = `
*, ::before, ::after { box-sizing: border-box; }
body { margin: 0; }
[data-pdf-view] > span, [data-pdf-view] > a { display: block; }
[data-pdf-page] + [data-pdf-page] { break-before: page; }
`;

export interface RenderPdfOptions extends Omit<
  RenderOptions,
  "footerTemplate" | "headerTemplate"
> {
  /** Font files used by the document, matched by family, weight, and style. */
  fonts?: FontInput[];
  /** Repeated in the bottom margin of every page. Reserve room with `margin`. */
  footer?: ReactElement;
  /** Repeated in the top margin of every page. Reserve room with `margin`. */
  header?: ReactElement;
  /** Image bytes keyed by the `src` used in the document. */
  images?: Record<string, ArrayBuffer | Uint8Array>;
  /** Overrides where `bloodpdf.wasm` is loaded from. Read on the first render. */
  wasm?: WasmSource;
}

let enginePromise: Promise<BloodPdfEngine> | undefined;

const loadEngine = async (wasm?: WasmSource) => {
  try {
    return await createEngine(wasm);
  } catch (error) {
    enginePromise = undefined;
    throw error;
  }
};

const getEngine = (wasm?: WasmSource) => {
  enginePromise ??= loadEngine(wasm);
  return enginePromise;
};

const fillCounter = (html: string, name: string, value: number) =>
  html.replaceAll(
    new RegExp(`(<span[^>]*class="${name}"[^>]*>)(</span>)`, "g"),
    `$1${value}$2`
  );

const hasCounter = (html: string) =>
  html.includes('class="pageNumber"') || html.includes('class="totalPages"');

/**
 * bloodpdf only fills page counters in the page margins. In the document body,
 * number each `<Page>` by the PDF page it ends on, which is where its footer is.
 */
const fillBodyCounters = (
  body: string,
  totalPages: number,
  countPages: (css: string) => number
) => {
  const [start, ...pages] = body.split(/(?=<div data-pdf-page)/);
  const onePagePerElement = pages.length === totalPages;
  const numbered = pages.map((page, index) => {
    if (!page.includes('class="pageNumber"')) {
      return page;
    }
    let pageNumber = index + 1;
    if (index === pages.length - 1) {
      pageNumber = totalPages;
    } else if (!onePagePerElement) {
      pageNumber = countPages(
        `[data-pdf-page]:nth-child(n+${index + 2}) { display: none !important; }`
      );
    }
    return fillCounter(page, "pageNumber", pageNumber);
  });

  return fillCounter(
    [fillCounter(start, "pageNumber", totalPages), ...numbered].join(""),
    "totalPages",
    totalPages
  );
};

/**
 * Render a pdfcn document to PDF bytes with bloodpdf.
 *
 * bloodpdf never touches the network or file system, so pass every font and
 * image the document needs. Check `warnings` for characters without a glyph.
 */
export const renderPdf = async (
  element: ReactElement,
  { css, footer, header, images, wasm, ...options }: RenderPdfOptions = {}
): Promise<RenderDetailedResult> => {
  const [{ renderToStaticMarkup }, engine] = await Promise.all([
    import("react-dom/server"),
    getEngine(wasm),
  ]);

  const body = renderToStaticMarkup(element);
  const title = body.match(/data-pdf-document="([^"]*)"/)?.[1] ?? "";
  const headerTemplate = header && renderToStaticMarkup(header);
  const footerTemplate = footer && renderToStaticMarkup(footer);
  const renderBody = (content: string, extraCss = "") =>
    engine.renderDetailed(
      `<!doctype html><html><head><title>${title}</title></head><body>${content}</body></html>`,
      {
        margin: 0,
        pageSize: "A4",
        ...options,
        css: [BASE_CSS, ...[css ?? []].flat(), extraCss],
        footerTemplate,
        headerTemplate,
      }
    );

  try {
    for (const [src, data] of Object.entries(images ?? {})) {
      engine.registerImage(src, data);
    }

    const result = renderBody(body);
    if (!hasCounter(body)) {
      return result;
    }
    return renderBody(
      fillBodyCounters(
        body,
        result.pageCount,
        (extraCss) => renderBody(body, extraCss).pageCount
      )
    );
  } finally {
    engine.clearImages();
  }
};
