
import http from "node:http";
import { readFile } from "node:fs/promises";
import handler from "./api/todos.js";

const PORT = 3000;

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  console.log(req.method, url.pathname + url.search);

  if (url.pathname === "/api/todos") {
    req.query = Object.fromEntries(url.searchParams);

    let raw = "";
    for await (const chunk of req) raw += chunk;

    try {
      req.body = raw ? JSON.parse(raw) : undefined;
    } catch {
      res.writeHead(400, { "Content-Type": "application/json" });
      return res.end('{"error":"Body is not valid JSON"}');
    }

    res.status = (code) => {
      res.statusCode = code;
      return res;
    };

    res.json = (obj) => {
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(obj));
      return res;
    };

    return handler(req, res);
  }

  if (url.pathname === "/" || url.pathname === "/index.html") {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8"
    });

    return res.end(
      await readFile(new URL("./index.html", import.meta.url))
    );
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not found");

}).listen(PORT, () => {
  console.log(`To-Do app running at http://localhost:${PORT} (Ctrl+C to stop)`);
});
