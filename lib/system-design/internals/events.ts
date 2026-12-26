import type { Sequences } from "./types";

export const events = {
  "cdn": [
    {
      component: "the origin request",
      stages: [
        ["incoming", "Ask for video", "Tokyo · 2 MB", "The browser requests the video from the site’s primary server."],
        ["network", "Cross ocean", "Tokyo → Virginia", "The request travels across a long network path before the server can respond."],
        ["outgoing", "Return video", "190 ms RTT", "The origin sends the bytes back. Each direct request pays this long round trip."],
      ],
    },
    {
      component: "an edge hit",
      stages: [
        ["router", "Find edge", "Tokyo PoP", "The CDN directs this request to a nearby point of presence in Tokyo."],
        ["memory", "Check asset", "Fresh copy", "The edge finds the video under its cache key and checks its freshness."],
        ["outgoing", "Serve locally", "12 ms", "The edge returns the cached bytes without waiting for Virginia."],
      ],
    },
    {
      component: "an edge miss",
      auto: true,
      stages: [
        ["lookup", "Check Sydney", "Cache miss", "The Sydney edge has no fresh copy of this video."],
        ["network", "Fetch upstream", "Shield · 230 ms", "An upstream cache called the origin shield supplies the asset, fetching from the origin if needed."],
        ["memory", "Fill edge", "Next hit · 14 ms", "Sydney caches the response. Subsequent local requests can skip the upstream trip."],
      ],
    },
  ],
  "websockets": [
    {
      component: "a polling cycle",
      stages: [
        ["clock", "Start timer", "Every 2 s", "The browser waits for a timer even when there is no new activity."],
        ["outgoing", "Ask for updates", "GET /messages", "Each tick sends a fresh HTTP request with its own headers."],
        ["incoming", "Check response", "95% empty", "Most responses contain no new messages. The polling timer starts again."],
      ],
    },
    {
      component: "the socket upgrade",
      auto: true,
      stages: [
        ["network", "Open channel", "TCP socket", "The browser establishes the underlying connection to the server."],
        ["outgoing", "Ask to switch", "Upgrade: websocket", "An HTTP/1.1 request proposes WebSocket and includes the handshake fields."],
        ["check", "Switch protocols", "HTTP 101", "After validating the handshake, both ends start using WebSocket frames on the same connection."],
      ],
    },
    {
      component: "a live connection",
      stages: [
        ["write", "Frame message", "Payload + header", "A small server message can use a two-byte frame header. Browser frames also carry a mask."],
        ["outgoing", "Push frame", "Server → browser", "The server sends immediately when it has a new message."],
        ["incoming", "Receive reply", "Browser → server", "The connection carries traffic in both directions independently, without a polling timer."],
      ],
    },
  ],
  "webhooks": [
    {
      component: "event delivery",
      stages: [
        ["check", "Confirm charge", "$149", "The payment processor records a successful charge."],
        ["document", "Build event", "payment_intent.succeeded", "Stripe prepares an event with a unique ID and the payment details."],
        ["outgoing", "Send webhook", "HTTP POST", "Stripe sends the event to the registered endpoint as an HTTP request."],
      ],
    },
    {
      component: "webhook verification",
      auto: true,
      stages: [
        ["incoming", "Keep raw body", "Request bytes", "The endpoint saves the original request body before parsing JSON."],
        ["lookup", "Read header", "Stripe-Signature", "The receiver passes the header, raw body and endpoint secret to the provider’s SDK."],
        ["secure", "Verify event", "Signature valid", "The SDK checks the signature and timestamp. Only a verified event can continue."],
      ],
    },
    {
      component: "the acknowledgement",
      stages: [
        ["memory", "Claim event", "SET NX · event.id", "An atomic insert in Redis identifies a delivery that is already being handled."],
        ["queue", "Enqueue once", "Fulfillment job", "The app queues the new order for a background worker and records successful handoff."],
        ["outgoing", "Acknowledge", "200 OK · <50 ms", "The endpoint confirms receipt without waiting for order fulfillment."],
      ],
    },
  ],
  "microservices": [
    {
      component: "the API entry point",
      stages: [
        ["incoming", "Read request", "POST /orders", "The gateway matches the request to the order endpoint."],
        ["secure", "Verify identity", "JWT · Auth Service", "The authentication service checks the token and identifies the customer."],
        ["router", "Forward order", "Quota passed", "After checking the customer’s rate limit, the gateway sends the request to Order Service."],
      ],
    },
    {
      component: "service ownership",
      stages: [
        ["database", "Create order", "Orders DB", "Order Service writes a pending order to its own database."],
        ["network", "Take payment", "Stripe · $149", "Payment Service asks the payment processor to collect the money."],
        ["write", "Record charge", "Payment ledger", "Payment Service updates its own ledger. The order database stays under Order Service’s control."],
      ],
    },
    {
      component: "a saga rollback",
      auto: true,
      stages: [
        ["stop", "Reserve stock", "Out of stock", "Inventory cannot reserve the item after the payment has succeeded."],
        ["router", "Compensate", "Refund command", "The coordinator asks Payment Service to undo the financial effect of the earlier charge."],
        ["write", "Record refund", "$149 refunded", "Payment Service records a new refund and the order can transition to cancelled."],
      ],
    },
  ],
} satisfies Sequences;
