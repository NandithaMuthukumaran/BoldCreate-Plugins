# Changelog

All notable changes to this plugin will be documented here.

## 0.8.0 - 2026-12-05

- Breaking: the OAuth client settings are now `GOOGLE_CLOUD_AGENT_PLATFORM_CLIENT_ID` and `GOOGLE_CLOUD_AGENT_PLATFORM_CLIENT_SECRET` instead of the shared `CLIENT_ID` and `CLIENT_SECRET`, so an unrelated variable of that name is no longer sent to Google. Re-enter the client ID and secret under the new names.

## 0.7.0 - 2026-10-29

- Updated plugin version for marketplace release.

## 0.1.0 - 2026-10-26

- First version: Gemini Enterprise Agent Platform (Vertex AI) remote MCP servers over streamable HTTP.
