import type { Sequences } from "./types";

export const reliability = {
  "message-queues": [
    {
      component: "the producer",
      stages: [
        ["document", "Prepare job", "Transcode video", "The API packages a reference to the video and the desired output format."],
        ["queue", "Enqueue", "About 1 ms", "The broker accepts the job for later delivery to a worker."],
        ["outgoing", "Return early", "202 Accepted", "The browser knows processing has been scheduled and can stop waiting for the upload request."],
      ],
    },
    {
      component: "the worker pool",
      auto: true,
      stages: [
        ["queue", "Buffer burst", "Pending jobs", "When work arrives faster than workers can finish it, the broker holds the excess."],
        ["worker", "Pull job", "10 worker pods", "Each available worker claims work when it has capacity to process another video."],
        ["check", "Acknowledge", "5 s per task", "After saving its output, the worker confirms completion and can take another job."],
      ],
    },
    {
      component: "the dead letter queue",
      stages: [
        ["incoming", "Decode job", "Order 9942", "The consumer reads the order and finds an invalid currency value."],
        ["clock", "Retry job", "3 retries", "The same validation error persists through the configured retry limit."],
        ["queue", "Isolate failure", "DLQ", "The failed message moves to a separate queue for investigation. Healthy jobs continue."],
      ],
    },
  ],
  "rate-limiting": [
    {
      component: "the token bucket",
      auto: true,
      stages: [
        ["memory", "Read bucket", "5 of 5", "Redis looks up this caller’s tokens and accounts for any refill since the last check."],
        ["compute", "Spend token", "5 → 4", "The limiter checks and decrements the available token count atomically."],
        ["outgoing", "Allow request", "0.5 ms · 200 OK", "The request passes the limiter and the backend returns a successful response."],
      ],
    },
    {
      component: "a traffic burst",
      stages: [
        ["incoming", "Receive burst", "4 requests", "Four more requests arrive before another token is added."],
        ["compute", "Charge each", "4 → 3 → 2 → 1", "The limiter grants the first three requests, spending one token for each."],
        ["memory", "Empty bucket", "1 → 0", "The fourth request consumes the last available token."],
      ],
    },
    {
      component: "a rejected request",
      stages: [
        ["lookup", "Check balance", "0 tokens", "Another request arrives before the bucket can refill."],
        ["clock", "Compute wait", "Retry-After: 2", "The limiter calculates how many seconds until a token is available."],
        ["stop", "Reject request", "HTTP 429", "The gateway sends Too Many Requests and a retry delay. No work reaches the backend."],
      ],
    },
  ],
  "api-gateways": [
    {
      component: "gateway authentication",
      stages: [
        ["network", "Terminate TLS", "HTTPS", "The gateway completes the secure connection and reads the incoming HTTP request."],
        ["secure", "Validate token", "JWT", "The gateway checks the token’s signature and claims using its configured verifier."],
        ["check", "Set identity", "Alex · user 42", "The verified identity is available for rate limiting and access checks."],
      ],
    },
    {
      component: "the quota check",
      stages: [
        ["lookup", "Find bucket", "user:42", "The gateway uses the verified user ID to select a Redis bucket."],
        ["compute", "Apply limit", "4 of 5 left", "The limiter atomically checks the available balance and pays for this request."],
        ["check", "Approve", "0.5 ms", "A successful decision allows the gateway to continue to routing."],
      ],
    },
    {
      component: "service discovery",
      auto: true,
      stages: [
        ["lookup", "Match path", "/api/v1/orders/*", "The routing table maps this path prefix to the logical Order Service."],
        ["network", "Resolve target", "Order pod 3", "The gateway looks up healthy instances and chooses a destination from the registry results."],
        ["router", "Dispatch", "gRPC · port 8002", "The gateway forwards the internal call to the selected pod and awaits the result."],
      ],
    },
  ],
  "idempotency": [
    {
      component: "the first payment",
      stages: [
        ["incoming", "Receive key", "uuid-9b1d", "The client sends a unique key for this payment attempt. The server reserves it before processing."],
        ["worker", "Charge once", "$149", "The payment service processes the new request and creates a receipt."],
        ["memory", "Save response", "TTL · 24 h", "The server stores the receipt under the key so later requests can reuse it."],
      ],
    },
    {
      component: "a payment retry",
      auto: true,
      stages: [
        ["clock", "Lose response", "Timeout", "The payment succeeded, but the first response never reached the browser."],
        ["outgoing", "Resend request", "Same key · uuid-9b1d", "The client retries the same payment with its original key."],
        ["lookup", "Match record", "Redis hit", "The server finds the completed record and checks that the request matches. It skips the charge."],
      ],
    },
    {
      component: "a receipt replay",
      stages: [
        ["memory", "Load receipt", "Stored response", "The server retrieves the original payment result from the idempotency record."],
        ["outgoing", "Replay result", "1 ms", "The API sends back the original receipt so the browser can show confirmation."],
        ["check", "Check total", "$149 billed", "Both attempts now refer to the same payment. The ledger contains just one charge."],
      ],
    },
  ],
} satisfies Sequences;
