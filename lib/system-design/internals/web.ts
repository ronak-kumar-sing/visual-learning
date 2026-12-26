import type { Sequences } from "./types";

export const web = {
  "http-https": [
    {
      component: "TCP connection setup",
      stages: [
        ["outgoing", "Open socket", "SYN", "The client asks the server to accept a connection on port 443."],
        ["incoming", "Acknowledge", "SYN + ACK", "The server acknowledges the client and supplies its own starting sequence number."],
        ["check", "Confirm", "ACK", "Both endpoints can now exchange an ordered byte stream for the TLS handshake."],
      ],
    },
    {
      component: "certificate validation",
      auto: true,
      stages: [
        ["incoming", "Read chain", "Site certificate", "The TLS client receives the site certificate and any intermediate certificates."],
        ["check", "Check trust", "Trusted issuer", "The client verifies the certificate chain against a trusted root and checks validity dates."],
        ["secure", "Match host", "Hostname matches", "The requested hostname must be covered by the certificate before the client trusts the connection."],
      ],
    },
    {
      component: "TLS key setup",
      stages: [
        ["secure", "Agree on secrets", "TLS handshake", "The two endpoints establish shared key material. The key transport illustrated here is a legacy TLS example."],
        ["compute", "Derive traffic keys", "Client and server keys", "The TLS implementation derives separate traffic keys for the two directions."],
        ["check", "Confirm handshake", "Finished", "Both sides check that they agree on the handshake before exchanging application data."],
      ],
    },
    {
      component: "a TLS record",
      stages: [
        ["document", "Frame data", "HTTP bytes", "The TLS library splits the outgoing application stream into records."],
        ["secure", "Protect record", "Ciphertext + tag", "Authenticated encryption hides the content and adds a tag for detecting changes."],
        ["check", "Verify and read", "HTTP message", "The receiver checks authenticity before it passes the recovered bytes to the HTTP parser."],
      ],
    },
  ],
  "apis": [
    {
      component: "the API client",
      stages: [
        ["incoming", "Read input", "Tokyo", "The travel site takes the city selected by the visitor."],
        ["write", "Build query", "city=Tokyo", "The client encodes the city as a query parameter and sets the request method."],
        ["outgoing", "Send request", "GET /api/weather", "The client sends the assembled request with its credentials to the API."],
      ],
    },
    {
      component: "the API gateway",
      stages: [
        ["lookup", "Read credentials", "API key or token", "The gateway extracts the credentials from the request headers."],
        ["check", "Check access", "Weather read", "It verifies the caller and checks access to the weather service."],
        ["router", "Match endpoint", "/api/weather", "The matching route forwards the city parameter to a healthy service instance."],
      ],
    },
    {
      component: "the weather service",
      auto: true,
      stages: [
        ["lookup", "Parse city", "city → Tokyo", "The handler validates the parameter before using it in a database query."],
        ["database", "Read weather", "Latest Tokyo row", "The database finds the most recent observation for the requested city."],
        ["document", "Encode JSON", "application/json", "The service maps the stored fields into the response format the travel site expects."],
      ],
    },
    {
      component: "the travel website",
      stages: [
        ["incoming", "Receive response", "200 OK", "The HTTP client reads the success status and response headers."],
        ["lookup", "Decode body", "JSON → object", "The application parses the body into fields it can access by name."],
        ["display", "Refresh widget", "Tokyo forecast", "The interface replaces its loading state with the returned weather information."],
      ],
    },
  ],
  "rest-api": [
    {
      component: "the read handler",
      stages: [
        ["router", "Match route", "GET /articles/42", "The router identifies the articles endpoint and extracts resource ID 42."],
        ["database", "Read record", "id = 42", "The handler checks access and fetches the requested article without changing it."],
        ["outgoing", "Return article", "200 OK", "The response body contains a representation of the stored article."],
      ],
    },
    {
      component: "the create handler",
      auto: true,
      stages: [
        ["check", "Validate body", "POST /articles", "The server checks the submitted fields against its article schema."],
        ["write", "Insert row", "New article ID", "The database creates a record and assigns an identifier to the new article."],
        ["outgoing", "Send location", "201 Created", "The client receives the new resource location and can use it for later requests."],
      ],
    },
    {
      component: "the replacement handler",
      stages: [
        ["lookup", "Read target", "PUT /articles/42", "The route identifies the existing resource the client wants to replace."],
        ["write", "Replace fields", "id = 42", "The handler writes the supplied representation under the same identifier."],
        ["check", "Repeat safely", "200 OK", "Sending the identical replacement again leaves the resource in the same state."],
      ],
    },
    {
      component: "the delete handler",
      stages: [
        ["router", "Find target", "DELETE /articles/42", "The server identifies the resource and checks permission to remove it."],
        ["write", "Delete row", "42 → absent", "The database removes the matching record. A repeat request cannot delete it twice."],
        ["outgoing", "End response", "204 No Content", "The server confirms success without sending a response body."],
      ],
    },
  ],
  "graphql": [
    {
      component: "the query parser",
      stages: [
        ["incoming", "Read query", "POST /graphql", "The server reads a query document from the request body."],
        ["lookup", "Parse selections", "id, name", "The parser builds a tree of exactly the fields the client requested."],
        ["check", "Check schema", "User fields", "The validator confirms both fields exist on the selected type before execution."],
      ],
    },
    {
      component: "the GraphQL engine",
      auto: true,
      stages: [
        ["lookup", "Build plan", "User → postsCount", "The engine walks the parsed field selections and locates the matching resolvers."],
        ["database", "Resolve fields", "User + post count", "Resolvers fetch the user and count related posts. One client call can still require several backend reads."],
        ["document", "Shape result", "Selected fields", "The server assembles the requested fields into the matching JSON structure."],
      ],
    },
    {
      component: "a mutation",
      stages: [
        ["check", "Check arguments", "updateUser(101)", "The server checks the requested changes and the caller’s permission to edit the user."],
        ["write", "Update profile", "User 101", "The mutation resolver writes the new field values to storage."],
        ["outgoing", "Select result", "Updated profile", "The engine reads the requested return fields from the updated object and sends them back."],
      ],
    },
  ],
  "databases": [
    {
      component: "the account table",
      stages: [
        ["database", "Read row A", "$500", "The first account has a committed balance of five hundred dollars."],
        ["database", "Read row B", "$500", "The second account starts with the same balance."],
        ["compute", "Check sum", "$1,000", "The transfer must preserve the combined balance once both changes are applied."],
      ],
    },
    {
      component: "the debit transaction",
      stages: [
        ["secure", "Lock row A", "BEGIN", "The transaction takes a write lock to prevent a conflicting update to the same row."],
        ["compute", "Subtract amount", "$500 − $100", "The engine checks that account A has enough funds for the transfer."],
        ["write", "Stage debit", "A = $400", "The new balance belongs to the open transaction. A rollback would discard it."],
      ],
    },
    {
      component: "the credit transaction",
      stages: [
        ["secure", "Lock row B", "B = $500", "The transaction obtains access to the destination row before applying the credit."],
        ["write", "Stage credit", "B = $600", "Both provisional balances now include the transfer."],
        ["check", "Check total", "$400 + $600", "The result preserves the original thousand dollars and both balances remain non-negative."],
      ],
    },
    {
      component: "the commit log",
      auto: true,
      stages: [
        ["write", "Record changes", "A −100 · B +100", "The database records enough information in its write-ahead log to replay the changes."],
        ["database", "Flush log", "COMMIT", "The engine makes the commit record durable before acknowledging success in this example."],
        ["check", "Publish balances", "A $400 · B $600", "Readers can now see both changes together. Data pages can be written to disk later."],
      ],
    },
  ],
} satisfies Sequences;
