import { isMarkdownPreferred, rewritePath } from "fumadocs-core/negotiation";
import { intlayerProxy } from "next-intlayer/proxy";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { ROUTES } from "@/constants/routes";
import { docsContentRoute, homeContentRoute } from "@/lib/docs";
import { i18n } from "@/lib/i18n";

const { rewrite: rewriteDocs } = rewritePath(
  `${ROUTES.DOCS}{/*path}`,
  `${docsContentRoute}{/*path}/content.md`
);
const { rewrite: rewriteSuffix } = rewritePath(
  `${ROUTES.DOCS}{/*path}.md`,
  `${docsContentRoute}{/*path}/content.md`
);

const LOCALE_PREFIX = new RegExp(`^/(?:${i18n.languages.join("|")})(?=/|$)`);

const rewriteMarkdown = (request: NextRequest) => {
  const pathname =
    request.nextUrl.pathname.replace(LOCALE_PREFIX, "") || ROUTES.HOME;
  const suffixPath = rewriteSuffix(pathname);

  if (suffixPath) {
    return NextResponse.rewrite(new URL(suffixPath, request.nextUrl));
  }

  if (!isMarkdownPreferred(request)) {
    return null;
  }

  if (
    pathname === ROUTES.HOME &&
    (request.method === "GET" || request.method === "HEAD")
  ) {
    return NextResponse.rewrite(new URL(homeContentRoute, request.nextUrl));
  }

  const docsPath = rewriteDocs(pathname);

  return docsPath
    ? NextResponse.rewrite(new URL(docsPath, request.nextUrl))
    : null;
};

const proxy = (request: NextRequest) => {
  const markdown = rewriteMarkdown(request);

  if (markdown) {
    return markdown;
  }

  return request.nextUrl.pathname.endsWith(".md")
    ? NextResponse.next()
    : intlayerProxy(request);
};

export default proxy;

export const config = {
  matcher: [
    "/((?!api|static|assets|robots|sitemap|sw|service-worker|manifest|.*\\..*|_next).*)",
    "/(.*\\.md)",
  ],
};
