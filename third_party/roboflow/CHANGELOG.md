# Changelog

All notable changes to this plugin will be documented here.

## 0.2.0 - 2026-12-05

- Skills now ask before minting an API key and writing it to `.env`, before starting paid mirror runs, and before enabling deletion of mirrored images.
- API key management examples send the key in the `Authorization: Bearer` header; the remaining query-string examples carry a warning.

## 0.1.0 - 2026-11-13

- First version: Roboflow remote MCP server over streamable HTTP.
