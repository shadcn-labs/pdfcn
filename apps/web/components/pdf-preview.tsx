"use client";

import { DownloadIcon } from "lucide-react";
import { createElement, useEffect, useRef, useState } from "react";
import takumiWasmUrl from "takumi-pdf/wasm-url";

import { Button } from "@/components/ui/button";
import { replacePreviewImageSources } from "@/examples/preview-assets";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  getPreviewFonts,
  getPreviewFontUrls,
} from "@/lib/theme-builder/preview-fonts";
import { cn } from "@/lib/utils";
import type { BaseName } from "@/registry/bases";
import type { PdfcnTheme } from "@/registry/themes";

const PREVIEW_LOGO_PATH = "/favicon.png";

let takumiWasmReady: Promise<unknown> | undefined;

interface PdfPreviewProps {
  base: BaseName;
  name: string;
  theme?: PdfcnTheme;
  className?: string;
  height?: React.CSSProperties["height"];
  onUrlChange?: (url: string | null) => void;
}

const startTakumi = async (
  initialize: (input: { module_or_path: URL }) => Promise<unknown>
) => {
  try {
    return await initialize({ module_or_path: takumiWasmUrl });
  } catch (error) {
    takumiWasmReady = undefined;
    throw error;
  }
};

const initializeTakumi = (
  initialize: (input: { module_or_path: URL }) => Promise<unknown>
) => {
  takumiWasmReady ??= startTakumi(initialize);

  return takumiWasmReady;
};

const loadTakumiElement = async (name: string, theme?: PdfcnTheme) => {
  if (theme) {
    const { InvoiceClassicDocument } =
      await import("@/registry/bases/takumi/blocks/invoice-classic/invoice-classic");

    return createElement(InvoiceClassicDocument, { theme });
  }

  const { demos } = await import("@/examples/__index__");
  const Demo = demos.takumi[name];
  if (!Demo) {
    throw new Error(`Unknown Takumi demo: ${name}`);
  }

  return createElement(Demo);
};

const loadBloodpdfElement = async (name: string, theme?: PdfcnTheme) => {
  if (theme) {
    const { InvoiceClassicDocument } =
      await import("@/registry/bases/bloodpdf/blocks/invoice-classic/invoice-classic");

    return createElement(InvoiceClassicDocument, { theme });
  }

  const { demos } = await import("@/examples/__index__");
  const Demo = demos.bloodpdf[name];
  if (!Demo) {
    throw new Error(`Unknown bloodpdf demo: ${name}`);
  }

  return createElement(Demo);
};

const loadPreviewLogo = async () => {
  const response = await fetch(PREVIEW_LOGO_PATH);
  if (!response.ok) {
    throw new Error(`Unable to load preview logo (${response.status})`);
  }

  return {
    sources: [
      {
        data: await response.arrayBuffer(),
        src: PREVIEW_LOGO_PATH,
      },
    ],
  };
};

const loadPreviewFontFiles = (theme?: PdfcnTheme) =>
  Promise.all(
    getPreviewFonts([
      ...new Set([
        theme?.typography.body.fontFamily,
        theme?.typography.heading.fontFamily,
      ]),
    ]).map(async ({ family, italic, src, weight }) => {
      const response = await fetch(src as string);
      if (!response.ok) {
        throw new Error(`Unable to load ${family} (${response.status})`);
      }

      return { data: await response.arrayBuffer(), family, italic, weight };
    })
  );

const renderBloodpdfPreview = async (name: string, theme?: PdfcnTheme) => {
  const [{ renderPdf }, { getBloodpdfPreviewOptions }, element, images, fonts] =
    await Promise.all([
      import("@/registry/bases/bloodpdf/lib/render-pdf"),
      import("@/examples/preview-config"),
      loadBloodpdfElement(name, theme),
      loadPreviewLogo(),
      loadPreviewFontFiles(theme),
    ]);
  const { pdf } = await renderPdf(element, {
    ...getBloodpdfPreviewOptions(name),
    fonts,
    images: Object.fromEntries(
      images.sources.map(({ data, src }) => [src, data])
    ),
  });

  return pdf;
};

const loadInkoxideElement = async (name: string, theme?: PdfcnTheme) => {
  if (theme) {
    const { InvoiceClassicDocument } =
      await import("@/registry/bases/inkoxide/blocks/invoice-classic/invoice-classic");

    return createElement(InvoiceClassicDocument, { theme });
  }

  const { demos } = await import("@/examples/__index__");
  const Demo = demos.inkoxide[name];
  if (!Demo) {
    throw new Error(`Unknown Inkoxide demo: ${name}`);
  }

  return createElement(Demo);
};

const registeredInkoxideFonts = new Set<string>();

const renderInkoxidePreview = async (name: string, theme?: PdfcnTheme) => {
  const [{ Font, renderToBuffer }, { sources }, element] = await Promise.all([
    import("@inkoxide/react/browser"),
    loadPreviewLogo(),
    loadInkoxideElement(name, theme),
  ]);

  const fonts = getPreviewFonts([
    theme?.typography.body.fontFamily,
    theme?.typography.heading.fontFamily,
  ]);
  for (const { family, src, weight } of fonts) {
    if (typeof src === "string" && !registeredInkoxideFonts.has(src)) {
      registeredInkoxideFonts.add(src);
      Font.register({ family, fontWeight: weight as number, src });
    }
  }

  return renderToBuffer(element, {
    images: Object.fromEntries(
      sources.map(({ data, src }) => [src, new Uint8Array(data)])
    ),
  });
};

const assertPdfHasPages = (pdfBytes: Uint8Array) => {
  const source = new TextDecoder("latin1").decode(pdfBytes);
  const pageCounts = [...source.matchAll(/\/Count\s+(\d+)/g)].map((match) =>
    Number(match[1])
  );
  if (pageCounts.length > 0 && Math.max(...pageCounts) === 0) {
    throw new Error("PDF renderer returned a document with no pages");
  }
};

export const PdfPreview = ({
  base,
  name,
  theme,
  className,
  height = 640,
  onUrlChange,
}: PdfPreviewProps) => {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let nextPdfUrl: string | undefined;
    setPdfUrl(null);
    setError(null);
    onUrlChange?.(null);

    (async () => {
      try {
        let pdfBytes: Uint8Array;

        if (base === "takumi") {
          const [
            { default: initialize, render },
            { getTakumiPreviewOptions },
            images,
            element,
          ] = await Promise.all([
            import("takumi-pdf/no-init"),
            import("@/examples/preview-config"),
            loadPreviewLogo(),
            loadTakumiElement(name, theme),
          ]);

          await initializeTakumi(initialize);
          const buffer = await render(element, {
            ...getTakumiPreviewOptions(name),
            ...(theme && {
              fonts: getPreviewFontUrls([
                theme.typography.body.fontFamily,
                theme.typography.heading.fontFamily,
              ]),
            }),
            images,
          });
          pdfBytes = new Uint8Array(buffer);
        } else if (base === "bloodpdf") {
          pdfBytes = await renderBloodpdfPreview(name, theme);
        } else if (base === "inkoxide") {
          pdfBytes = await renderInkoxidePreview(name, theme);
        } else if (theme) {
          const [
            { InvoiceClassicDocument },
            { renderSerializedDoc },
            { serialize },
          ] = await Promise.all([
            import("@/registry/bases/forme/blocks/invoice-classic/invoice-classic"),
            import("@formepdf/core/browser"),
            import("@formepdf/react"),
          ]);

          const document = replacePreviewImageSources(
            serialize(createElement(InvoiceClassicDocument, { theme }))
          );
          const previewFonts = getPreviewFonts([
            theme.typography.body.fontFamily,
            theme.typography.heading.fontFamily,
          ]);
          if (previewFonts.length > 0) {
            document.fonts = [...(document.fonts ?? []), ...previewFonts];
          }
          const buffer = await renderSerializedDoc(
            document as unknown as Record<string, unknown>
          );
          pdfBytes = new Uint8Array(buffer);
        } else {
          const [{ demos }, { renderSerializedDoc }, { serialize }] =
            await Promise.all([
              import("@/examples/__index__"),
              import("@formepdf/core/browser"),
              import("@formepdf/react"),
            ]);
          const Demo = demos.forme[name];
          if (!Demo) {
            throw new Error(`Unknown Forme demo: ${name}`);
          }

          const document = replacePreviewImageSources(
            serialize(createElement(Demo))
          );
          const buffer = await renderSerializedDoc(
            document as unknown as Record<string, unknown>
          );
          pdfBytes = new Uint8Array(buffer);
        }

        assertPdfHasPages(pdfBytes);
        nextPdfUrl = URL.createObjectURL(
          new Blob([pdfBytes as BlobPart], { type: "application/pdf" })
        );
        if (cancelled) {
          URL.revokeObjectURL(nextPdfUrl);
          return;
        }
        setPdfUrl(nextPdfUrl);
        onUrlChange?.(nextPdfUrl);
      } catch (renderError) {
        if (!cancelled) {
          setError(
            renderError instanceof Error
              ? renderError.message
              : "Failed to render PDF"
          );
        }
      }
    })();

    return () => {
      cancelled = true;
      if (nextPdfUrl) {
        URL.revokeObjectURL(nextPdfUrl);
        onUrlChange?.(null);
      }
    };
  }, [base, name, onUrlChange, theme]);

  return (
    <div
      ref={containerRef}
      data-slot="pdf-preview"
      className={cn("overflow-hidden rounded-lg border bg-muted/30", className)}
      style={{ minHeight: height }}
    >
      {error ? (
        <div
          className="flex items-center justify-center p-8 text-sm text-muted-foreground"
          style={{ minHeight: height }}
        >
          {error}
        </div>
      ) : null}
      {!error && !pdfUrl ? (
        <div
          className="flex items-center justify-center p-8 text-sm text-muted-foreground"
          style={{ minHeight: height }}
        >
          Rendering PDF…
        </div>
      ) : null}
      {pdfUrl && isMobile ? (
        <div
          className="flex flex-col items-center justify-center gap-4 bg-muted/10 p-6"
          style={{ minHeight: height }}
        >
          <p className="text-sm text-muted-foreground text-center">
            PDF preview is optimized for larger screens.
          </p>
          <Button asChild>
            <a href={pdfUrl} download={`${name}.pdf`}>
              <DownloadIcon />
              Download PDF
            </a>
          </Button>
        </div>
      ) : null}
      {pdfUrl && !isMobile ? (
        <iframe
          className="block w-full bg-background"
          src={`${pdfUrl}#toolbar=1&navpanes=0`}
          style={{ height }}
          title={`${name} PDF preview`}
        />
      ) : null}
    </div>
  );
};
