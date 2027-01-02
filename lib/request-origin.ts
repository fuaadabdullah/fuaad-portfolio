export function isAllowedOrigin(request: { headers: Headers; url: string }): boolean {
  const origin = request.headers.get("origin");
  if (origin === null || origin === "") return false;

  try {
    const originHost = new URL(origin).host;
    // Next builds request.url from its bind address ("localhost"), not the host the browser used,
    // so a same-origin visit to 127.0.0.1 was rejected. Browsers can't forge the Host header.
    const allowedHosts = [new URL(request.url).host];
    const hostHeader = request.headers.get("host");
    if (hostHeader !== null && hostHeader !== "") {
      allowedHosts.push(hostHeader);
    }
    if (process.env.NEXT_PUBLIC_SITE_URL !== undefined && process.env.NEXT_PUBLIC_SITE_URL !== "") {
      // A malformed env value must not 403 every request
      try {
        allowedHosts.push(new URL(process.env.NEXT_PUBLIC_SITE_URL).host);
      } catch {
        // ignore malformed NEXT_PUBLIC_SITE_URL
      }
    }
    return allowedHosts.includes(originHost);
  } catch {
    return false;
  }
}
