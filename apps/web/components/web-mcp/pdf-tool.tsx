"use client";

import { useWebMCP } from "use-webmcp-tool";

import { SITE } from "@/constants/site";

const BASES = ["takumi", "forme", "bloodpdf", "inkoxide"];

const BLOCK_NAMES = [
  "business-letter",
  "certificate",
  "cover-letter",
  "event-agenda",
  "event-ticket",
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
  "press-release",
  "project-proposal",
  "quarterly-report",
  "quote-estimate",
  "receipt",
  "report-financial",
  "report-marketing",
  "report-operations",
  "report-security",
  "resume",
  "shipping-label",
  "work-order",
];

/** Blocks that are not available on every base. */
const PARTIAL_BLOCK_BASES: Record<string, string[]> = {
  "business-letter": ["takumi"],
  certificate: ["takumi", "forme", "inkoxide"],
  "cover-letter": ["takumi"],
  "project-proposal": ["takumi"],
  "quarterly-report": ["takumi"],
  "quote-estimate": ["takumi"],
  receipt: ["takumi", "forme", "inkoxide"],
  resume: ["takumi"],
};

export const GeneratePdfTool = () => {
  useWebMCP({
    description:
      "Generate and download a PDF document. Opens the PDF in a new browser tab for viewing or downloading. Uses the template's default sample data.",
    execute: ({ block, base = "takumi" }: { block: string; base?: string }) => {
      if (!BLOCK_NAMES.includes(block)) {
        throw new Error(
          `Unknown block: ${block}. Available: ${BLOCK_NAMES.join(", ")}`
        );
      }
      const bases = PARTIAL_BLOCK_BASES[block] ?? BASES;
      if (!bases.includes(base)) {
        throw new Error(
          `${block} is not available for ${base}. Available: ${bases.join(", ")}`
        );
      }
      const url = `/api/pdf/${base}?name=${block}`;
      window.open(url, "_blank");
      return {
        base,
        block,
        message: `Opening ${block} PDF in a new tab using ${base} engine.`,
        ok: true,
        url,
      };
    },
    inputSchema: {
      properties: {
        base: {
          description: "PDF rendering engine (default: takumi)",
          enum: BASES,
          type: "string",
        },
        block: {
          description:
            "The document template to generate (e.g. invoice-classic)",
          enum: BLOCK_NAMES,
          type: "string",
        },
      },
      required: ["block"],
      type: "object",
    },
    name: `${SITE.NAME}_generate_pdf`,
  });

  return null;
};
