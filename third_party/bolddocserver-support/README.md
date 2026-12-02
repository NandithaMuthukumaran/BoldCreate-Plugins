# Bold Document Server Support

BoldCreate plugin that connects agents to Bold Document Server Support at support.bolddocserver.com through its hosted [Model Context Protocol](https://modelcontextprotocol.io/) server over streamable HTTP.

Create, update and route support tickets, reply to conversations, log work, and search the Knowledge Base on Bold Document Server Support.

## Install

- **BoldCreate Connect:** open **Marketplace**, find **Bold Document Server Support**, and click **Install**.
- **Cursor:** add this repository as a team marketplace, then install **Bold Document Server Support**.
- **Claude Code:** `/plugin marketplace add syncfusion/BoldCreate-Plugins`, then `/plugin install bolddocserver-support@boldcreate-plugins`.

## MCP

```json
{
  "mcpServers": {
    "bolddocserver-support": {
      "type": "http",
      "url": "https://support.bolddocserver.com/mcp"
    }
  }
}
```

This plugin has one MCP server for one site. The URL is fixed, so there is nothing to configure when you install it.

## Example prompts

Start with the read-only prompts. Use the others once you trust the results.

Read only:

- `Show my open tickets on Bold Document Server Support.`
- `Find tickets about "login error" and summarize the common cause.`
- `Search the Bold Document Server Support Knowledge Base for "reset password".`
- `What is the status and last reply on ticket 1234?`

Changes data (the agent should ask you to confirm first):

- `Reply to ticket 1234 saying we are looking into it.`
- `Add an internal note to ticket 1234: waiting on the customer's logs.`
- `Log 30 minutes of work on ticket 1234.`
- `Create a ticket titled "Cannot sign in" with high priority.`

## What it can do

| Area | What the agent can do |
| --- | --- |
| Tickets | Create, update, list and read tickets, change status, read response and resolution insights, and read ticket forms, fields and valid statuses. |
| Conversations | Post public replies, public notes and internal notes, and read message and change history. |
| Ticket links | Create and list related, parent and child links, and external web links. |
| Activities | Create, update, list and comment on tasks, calls and meetings. |
| Approvals | Create approval requests, list and read them, and submit responses. |
| Worklogs | Add and list billable and non-billable time entries. |
| Directory | Search contacts, contact groups, agents and assignment groups. |
| Identity and reference | Read the current user, organization and brand access, and field options such as categories, types, sources and time zones. |
| Knowledge Base | Browse category and section trees, search and list articles, read article details, and create articles. |

Everything is limited to what the signed-in user can see and do on support.bolddocserver.com, including their brand access.

## Setup

There are no settings to enter.

Auth is OAuth 2.0 (automatic registration). The first time the agent calls a tool, each member signs in to support.bolddocserver.com in the browser. Tool calls run with that member's permissions.

## Before you connect

- BoldDesk registers clients dynamically, so there is no client ID or secret to enter here.
- 13 of BoldDesk's tools create or change data: tickets, ticket links, messages, activities, approvals, worklogs and Knowledge Base articles. Try read-only requests first.
- To use an API key instead of OAuth, open the server in BoldCreate Connect, set **Authentication** to **API key**, use the header name `x-api-key`, and enter your API key from support.bolddocserver.com. The key acts with the permissions of its user. Keep it secret and rotate it regularly.
- Each Bold or Syncfusion help desk has its own plugin and its own sign-in. Install the plugin for the site you need.

## Docs

- BoldDesk MCP Server: https://developer.bolddesk.com/mcp-server/

## Logo

A copy of the icon at https://cdn.bolddesk.com/org%2Fc999e160-c285-4d6c-bb55-8469d8857c68%2Fimages%2Ffavicon_79454d8b.ico?generation=1794467605714406&alt=media, saved as `assets/logo.png`. The marketplace loads logos from this repository, not from a website, so replace the file if the site changes its icon. The logo is a trademark of its owner.

## License

The files in this plugin folder are MIT licensed, copyright Syncfusion, Inc.

The MIT licence covers this plugin only. It does not cover the Bold Document Server Support service at support.bolddocserver.com, its content, or the Syncfusion and Bold product names and marks. Your use of the service follows the terms of that site.
