# Changelog

All notable changes to this plugin will be documented here.

## 0.1.0 - 2026-12-01

- First version: remote MCP server for Bold Reports Community License (communitylicense.boldreports.com) over streamable HTTP.
- The endpoint is fixed at `https://communitylicense.boldreports.com/mcp`, so there is no host setting to enter.
- The auth mode is OAuth 2.0 (dynamic client registration). An API key in the `x-api-key` header is also supported by BoldDesk.
