// Edge middleware: send every www request to the apex domain with a 301,
// preserving the path and query string, including static files such as
// /ads.txt and images. Also route the default /sitemap.xml path to the
// sitemap index that robots.txt already names.
export default function middleware(request) {
  try {
    const url = new URL(request.url);
    if (url.hostname === "www.behavioralpsychology.pro") {
      url.hostname = "behavioralpsychology.pro";
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === "/sitemap.xml") {
      url.pathname = "/sitemap-index.xml";
      return Response.redirect(url.toString(), 301);
    }
  } catch (e) {
    return undefined;
  }
  return undefined;
}

export const config = {
  matcher: "/:path*",
};
