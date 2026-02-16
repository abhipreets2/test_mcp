// server.ts
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

serve(async (req) => {
  const url = new URL(req.url);

  // Health check
  if (url.pathname === "/") {
    return new Response("MCP Server Running", { status: 200 });
  }

  // Example MCP endpoint
  if (url.pathname === "/mcp") {
    const body = await req.json();

    // Example response
    return Response.json({
      jsonrpc: "2.0",
      id: body.id,
      result: {
        message: "Hello from Deno MCP server 🚀"
      }
    });
  }

  return new Response("Not Found", { status: 404 });
});

