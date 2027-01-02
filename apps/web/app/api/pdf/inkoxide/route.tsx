import { readFile } from "node:fs/promises";
import path from "node:path";

import { renderToBuffer, renderToTree } from "@inkoxide/react";

import { demos } from "@/examples/__index__";

const inkoxideDemos = demos.inkoxide;

export const GET = async (request: Request) => {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get("name");

  if (!name || !(name in inkoxideDemos)) {
    return new Response(`Unknown demo: ${name}`, { status: 404 });
  }

  try {
    const Demo = inkoxideDemos[name];
    if (searchParams.get("format") === "document") {
      return Response.json(await renderToTree(<Demo />));
    }

    const logo = await readFile(path.join(process.cwd(), "public/favicon.png"));
    const pdf = await renderToBuffer(<Demo />, {
      images: { "/favicon.png": logo },
    });

    return new Response(Buffer.from(pdf), {
      headers: {
        "Cache-Control": "no-store",
        "Content-Type": "application/pdf",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Render failed";
    return new Response(message, { status: 500 });
  }
};
