import type { RenderOptions as BloodpdfRenderOptions } from "bloodpdf";
import type { RenderOptions } from "takumi-pdf";

import { getPreviewFontUrls } from "@/lib/theme-builder/preview-fonts";
import { pointToCssPixel } from "@/registry/bases/takumi/lib/pdf-primitives";

const DEFAULT_MARGIN = 40;

const BLOCK_NAMES = new Set([
  "business-letter",
  "event-agenda",
  "certificate",
  "event-ticket",
  "cover-letter",
  "gift-certificate",
  "invoice-classic",
  "invoice-consultant",
  "invoice-corporate",
  "invoice-creative",
  "invoice-minimal",
  "invoice-modern",
  "lesson-plan",
  "medical-intake-form",
  "meeting-minutes",
  "packing-slip",
  "project-proposal",
  "press-release",
  "quote-estimate",
  "report-financial",
  "report-marketing",
  "report-operations",
  "quarterly-report",
  "report-security",
  "receipt",
  "resume",
  "shipping-label",
  "work-order",
]);

const COMPONENT_MARGINS: Record<string, number> = {
  divider: 30,
  heading: 30,
  link: 30,
  "page-break": 30,
  "page-footer": 30,
  "page-header": 30,
  section: 30,
  spacer: 30,
  stack: 30,
  text: 30,
};

const COMPONENT_SIZES: Record<
  string,
  Extract<RenderOptions, { viewport?: never }>["size"]
> = {
  badge: { height: pointToCssPixel(200), width: pointToCssPixel(595) },
  certificate: {
    height: pointToCssPixel(595),
    width: pointToCssPixel(842),
  },
  "event-ticket": {
    height: pointToCssPixel(252),
    width: pointToCssPixel(504),
  },
  "gift-certificate": {
    height: pointToCssPixel(595),
    width: pointToCssPixel(841),
  },
  "page-footer": {
    height: pointToCssPixel(300),
    width: pointToCssPixel(595),
  },
  "page-header": {
    height: pointToCssPixel(240),
    width: pointToCssPixel(595),
  },
  receipt: {
    height: pointToCssPixel(595),
    width: pointToCssPixel(420),
  },
  "shipping-label": {
    height: pointToCssPixel(432),
    width: pointToCssPixel(288),
  },
};

export const getTakumiPreviewOptions = (name: string): RenderOptions => {
  const margin = BLOCK_NAMES.has(name)
    ? 0
    : pointToCssPixel(COMPONENT_MARGINS[name] ?? DEFAULT_MARGIN);

  return {
    fonts:
      name === "code" ? getPreviewFontUrls(["Source Code Pro"]) : undefined,
    margin,
    size: COMPONENT_SIZES[name] ?? "a4",
  };
};

export const getBloodpdfPreviewOptions = (
  name: string
): Pick<BloodpdfRenderOptions, "margin" | "pageSize"> => {
  const { margin, size } = getTakumiPreviewOptions(name) as {
    margin: number;
    size: string | { height: number; width: number };
  };

  return {
    margin: `${margin}px`,
    pageSize:
      typeof size === "string"
        ? "A4"
        : { height: `${size.height}px`, width: `${size.width}px` },
  };
};
