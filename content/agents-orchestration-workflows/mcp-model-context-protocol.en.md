
Use MCP when a host needs a consistent way to connect an assistant to external capabilities. This lesson maps the host, client, and server roles using one safe example: read-only lookup of dated sign-in documents for a synthetic support ticket.

## Separate the three roles

The host is the application the user interacts with; it manages the model conversation, policy, and one or more MCP client connections. An MCP client is the protocol component inside the host that maintains a connection with a server and exchanges MCP messages. The MCP server exposes capabilities such as tools, resources, or prompts. It does not become the host, and a tool does not run inside the client. The [MCP architecture guide](https://modelcontextprotocol.io/docs/learn/architecture) explains this separation.

```mermaid
sequenceDiagram
  participant H as Host application
  participant C as MCP client
  participant S as MCP server
  H->>C: Provide approved task and policy
  C->>S: Initialize and negotiate capabilities
  S-->>C: Server information and capabilities
  C->>S: notifications/initialized
  C->>S: resources/read or tools/call
  S-->>C: Dated document result
  C-->>H: Return result for model context
```
The host owns the user-facing workflow, the client carries the protocol, and the server supplies the read-only capability.

## Keep the example read-only

Imagine a local documentation server that exposes a resource containing product guidance and a search tool limited to approved documents. The assistant may use the result to draft a cited reply, but the server cannot change account settings or send the reply. A person reviews any draft and confirms consequential changes through the normal product interface. Restrict the server to the intended document collection and disclose which sources it can read.

MCP has a lifecycle: client and server initialize, negotiate protocol version and capabilities, then enter normal operation after the initialized notification. The [lifecycle specification](https://modelcontextprotocol.io/specification/2025-03-26/basic/lifecycle) describes these phases. For a local process, the official [server quickstart](https://modelcontextprotocol.io/quickstart/server) demonstrates the server-side setup; clients and servers should not confuse protocol messages with ordinary application data.

## Choose and protect a transport

Standard input/output (stdio) suits a local host launching a server process; it avoids adding a network endpoint. Streamable HTTP is for a server accessed over HTTP and needs the protections appropriate to a network service, including origin validation and authentication. Follow the [transport specification](https://modelcontextprotocol.io/specification/2025-03-26/basic/transports), and do not expose a local server remotely merely to make integration easier. Keep logs off the stdio protocol stream.

Checkpoint: identify which component opens the connection (the client), which exposes the document capability (the server), and which enforces the user-facing policy (the host). If those answers are unclear, clarify ownership before adding a tool.

## Key takeaways

- The host coordinates; its MCP client communicates with each server.
- The server exposes scoped tools, resources, or prompts.
- Start with read-only access and protect network transports explicitly.
