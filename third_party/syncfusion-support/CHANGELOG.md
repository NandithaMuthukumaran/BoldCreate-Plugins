# Changelog

All notable changes to this plugin will be documented here.

## 0.1.0 - 2026-12-01

- Renamed from `bolddesk` (BoldDesk) to `syncfusion-support`. The plugin now connects to Syncfusion Support at support.syncfusion.com.
- Removed the `BOLDDESK_HOST` setting. The endpoint is fixed at `https://support.syncfusion.com/mcp`.
- Uses a generic support icon instead of the BoldDesk logo.
- The endpoint is fixed at `https://support.syncfusion.com/mcp`, so there is no host setting to enter.
- The auth mode is OAuth 2.0 (dynamic client registration). An API key in the `x-api-key` header is also supported by BoldDesk.

## Before the rename

Version history of the plugin when it was named `bolddesk`:

- 0.7.2 - 2026-11-20: shorter description, README claims that could not be confirmed removed, a note on write tools added, live endpoint check recorded, logo updated.
- 0.7.1 - 2026-11-05: first version. BoldDesk remote MCP server over streamable HTTP, with a per-account host setting.
