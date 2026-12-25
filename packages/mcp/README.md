# firakit-mcp

An [MCP](https://modelcontextprotocol.io) server that lets an AI assistant find Firakit icons, make
avatars and draw charts.

| Tool | What it does |
|---|---|
| `search_icons` | Finds icons by name or meaning |
| `get_icon` | Returns one icon as SVG or React code |
| `list_avatar_styles` | Lists avatar styles and their parts |
| `create_avatar` | Makes an avatar as SVG or React code |
| `chart_guide` | Explains how to write a chart |
| `create_chart` | Draws one of 24 kinds of chart as SVG |

## Set up

Claude Code:

```bash
claude mcp add firakit -- npx -y firakit-mcp
```

Other clients that read a JSON config:

```json
{
  "mcpServers": {
    "firakit": { "command": "npx", "args": ["-y", "firakit-mcp"] }
  }
}
```

It runs on your computer over stdio, needs Node.js 20 or newer, and sends nothing anywhere.
