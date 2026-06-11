import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { DatabaseSync } from "node:sqlite";

const DB_PATH = process.argv[2] ?? "./data/practice.db";
const db = new DatabaseSync(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS tokens (
    id     INTEGER PRIMARY KEY AUTOINCREMENT,
    name   TEXT NOT NULL,
    symbol TEXT NOT NULL UNIQUE,
    price  REAL NOT NULL
  )
`);

const server = new McpServer({
  name: "web3-token-server",
  version: "1.0.0",
});

server.tool(
  "get_token_price",
  "심볼로 토큰 가격 조회 (예: ETH, BTC, SOL)",
  { symbol: z.string().describe("토큰 심볼 (대문자)") },
  async ({ symbol }) => {
    const row = db.prepare("SELECT * FROM tokens WHERE symbol = ?").get(symbol.toUpperCase());
    if (!row) {
      return { content: [{ type: "text", text: `❌ '${symbol}' 토큰을 찾을 수 없습니다.` }] };
    }
    return {
      content: [{ type: "text", text: `💰 ${row.name} (${row.symbol}): $${row.price.toLocaleString()}` }],
    };
  }
);

server.tool(
  "list_tokens",
  "DB에 등록된 모든 토큰 목록 반환",
  {},
  async () => {
    const rows = db.prepare("SELECT * FROM tokens ORDER BY price DESC").all();
    if (rows.length === 0) {
      return { content: [{ type: "text", text: "등록된 토큰이 없습니다." }] };
    }
    const list = rows.map((r) => `• ${r.name} (${r.symbol}): $${r.price.toLocaleString()}`).join("\n");
    return { content: [{ type: "text", text: `📋 토큰 목록\n${list}` }] };
  }
);

server.tool(
  "add_token",
  "새 토큰을 DB에 추가",
  {
    name:   z.string().describe("토큰 이름 (예: Ethereum)"),
    symbol: z.string().describe("토큰 심볼 (예: ETH)"),
    price:  z.number().positive().describe("현재 가격 (USD)"),
  },
  async ({ name, symbol, price }) => {
    try {
      db.prepare("INSERT INTO tokens (name, symbol, price) VALUES (?, ?, ?)").run(name, symbol.toUpperCase(), price);
      return { content: [{ type: "text", text: `✅ ${name} (${symbol.toUpperCase()}) $${price} 추가됐습니다.` }] };
    } catch {
      return { content: [{ type: "text", text: `❌ '${symbol.toUpperCase()}' 심볼이 이미 존재합니다.` }] };
    }
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
