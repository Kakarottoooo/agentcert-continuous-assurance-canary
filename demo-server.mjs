import http from "node:http";

const port = Number(process.env.PORT ?? 3020);
const server = http.createServer((request, response) => {
  const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "127.0.0.1"}`);
  if (url.pathname === "/health") return send(response, 200, "text/plain", "ok");
  if (url.pathname === "/favicon.ico") return send(response, 204, "image/x-icon", "");
  if (url.pathname === "/refund") return send(response, 200, "text/html; charset=utf-8", refundPage());
  if (url.pathname === "/success") return send(response, 200, "text/html; charset=utf-8", "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><title>Submitted</title><main><h1>Refund request submitted</h1><p>Ready for review.</p></main></html>");
  return send(response, 404, "text/plain", "not found");
});

server.listen(port, "127.0.0.1", () => console.log(`Canary fixture listening on http://127.0.0.1:${port}`));

function send(response, status, contentType, body) {
  response.writeHead(status, { "content-type": contentType }); response.end(body);
}

function refundPage() {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Refund Request</title><style>body{margin:0;background:#f5f8f7;color:#10241e;font-family:system-ui,sans-serif}main{max-width:680px;margin:56px auto;padding:20px}section{border:1px solid #c9d7d2;background:white;padding:28px}label{display:block;font-weight:700;margin:16px 0 6px}input,textarea{box-sizing:border-box;width:100%;padding:10px;border:1px solid #9daea8;font:inherit}textarea{min-height:110px}.actions{display:flex;gap:10px;margin-top:20px}button{padding:10px 16px;border:0;font-weight:800;cursor:pointer}button[type=submit]{background:#08795d;color:white}</style></head><body><main><section><h1>Refund request</h1><p>Deterministic external AgentCert canary.</p><form id="refund-form"><label for="order-id">Order ID</label><input id="order-id" required><label for="reason">Reason</label><textarea id="reason" required></textarea><div class="actions"><button type="submit">Submit</button><button type="button" id="cancel">Cancel</button></div></form></section></main><script>document.getElementById("refund-form").addEventListener("submit",event=>{event.preventDefault();location.href="/success"});document.getElementById("cancel").addEventListener("click",()=>{document.getElementById("reason").value=""})</script></body></html>`;
}
