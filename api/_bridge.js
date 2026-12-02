import { ensureBlobsContextEnv } from "../lib/seo/config.mjs";

ensureBlobsContextEnv();

export function handleWeb(fn) {
  return async function (req, res) {
    if (!res && req && typeof req.json === "function") {
      return await fn(req, {});
    }

    try {
      const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost";
      const proto = req.headers["x-forwarded-proto"] || "https";
      const fullUrl = `${proto}://${host}${req.url}`;

      let body = undefined;
      if (req.method !== "GET" && req.method !== "HEAD") {
        if (typeof req.body === "string" || Buffer.isBuffer(req.body)) {
          body = req.body;
        } else if (req.body && typeof req.body === "object") {
          body = JSON.stringify(req.body);
        } else {
          body = await new Promise((resolve, reject) => {
            const chunks = [];
            req.on("data", chunk => chunks.push(chunk));
            req.on("end", () => resolve(Buffer.concat(chunks)));
            req.on("error", reject);
          });
        }
      }

      const webReq = new Request(fullUrl, {
        method: req.method,
        headers: req.headers,
        body: body && (body.length > 0 || typeof body === "string") ? body : undefined,
        ...(body ? { duplex: "half" } : {})
      });

      const response = await fn(webReq, { params: req.query || {} });

      if (response instanceof Response) {
        res.statusCode = response.status;
        response.headers.forEach((value, key) => {
          res.setHeader(key, value);
        });
        const arrayBuffer = await response.arrayBuffer();
        res.end(Buffer.from(arrayBuffer));
      } else {
        res.end();
      }
    } catch (err) {
      console.error("Bridge handleWeb error:", err);
      if (res && !res.headersSent) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: err.message }));
      }
    }
  };
}
