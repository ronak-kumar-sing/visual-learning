import type { Sequences } from "./types";

export const scale = {
  "sql-vs-nosql": [
    {
      component: "the SQL engine",
      stages: [
        ["lookup", "Find user", "Users table", "The query planner chooses how to locate the requested user row."],
        ["router", "Follow relation", "Primary → foreign key", "A join matches the user’s key to related records in another table."],
        ["document", "Project columns", "Result rows", "The engine returns the selected columns from each matching pair."],
      ],
    },
    {
      component: "the document store",
      auto: true,
      stages: [
        ["lookup", "Read key", "Document ID", "The client supplies the identifier of a document containing related data."],
        ["router", "Find partition", "Partition map", "The router uses the partition key to find the node that owns this document."],
        ["database", "Read document", "Nested JSON", "Embedded fields can be read together, avoiding a separate join for those fields."],
      ],
    },
    {
      component: "a partitioned cluster",
      stages: [
        ["network", "Lose contact", "A ↛ B", "A broken link prevents the two replicas from exchanging recent updates."],
        ["check", "Check policy", "Consistency first", "If the reader cannot confirm a current value, it may have to reject the read."],
        ["outgoing", "Compare policy", "Availability first", "A system that must answer can instead return its local value, even if another node has a newer one."],
      ],
    },
  ],
  "vertical-scaling": [
    {
      component: "the small instance",
      stages: [
        ["incoming", "Accept traffic", "1,000 requests/s", "One machine receives every incoming request."],
        ["worker", "Schedule work", "2 vCPU", "The scheduler shares two virtual processors among ready tasks."],
        ["memory", "Keep data hot", "4 GB RAM", "Memory holds application state and frequently used data for fast access."],
      ],
    },
    {
      component: "the instance upgrade",
      auto: true,
      stages: [
        ["queue", "Detect backlog", "10,000 requests/s", "At full CPU utilization, requests begin waiting for an available worker."],
        ["stop", "Drain instance", "Resize pending", "The operator stops accepting work and lets ongoing requests finish before the resize."],
        ["worker", "Restart larger", "8 vCPU · 32 GB", "The service restarts with more processors and memory. A single instance can be unavailable during this switch."],
      ],
    },
    {
      component: "the large instance",
      stages: [
        ["incoming", "Measure load", "50,000 requests/s", "The service sees another sustained increase in requests."],
        ["worker", "Run in parallel", "32 vCPU", "More ready tasks can execute at the same time when the workload is parallelizable."],
        ["memory", "Expand memory", "128 GB RAM", "The larger working set fits in memory, though this single host is still a failure point."],
      ],
    },
    {
      component: "the hardware limit",
      stages: [
        ["lookup", "Check size", "128 vCPU · 512 GB", "The instance already uses the largest configuration in this example."],
        ["queue", "Spot saturation", "120,000 requests/s", "At this load, new work competes for the same finite CPU, memory and I/O capacity."],
        ["router", "Split traffic", "Multiple hosts", "Adding another instance creates a separate pool of resources for incoming work."],
      ],
    },
  ],
  "horizontal-scaling": [
    {
      component: "a single worker",
      stages: [
        ["incoming", "Receive load", "5,000 requests/s", "The entry point forwards all traffic to one available instance."],
        ["worker", "Run requests", "Node 1", "The instance is using the full capacity assumed by the example."],
        ["stop", "Check fallback", "0 spare nodes", "If this node fails, the router has no alternative destination."],
      ],
    },
    {
      component: "the autoscaler",
      auto: true,
      stages: [
        ["lookup", "Sample demand", "15,000 requests/s", "The controller reads traffic and compares it with the target load per worker."],
        ["compute", "Size the pool", "15,000 ÷ 5,000 = 3", "Three workers are needed. One is running, so the controller requests two more."],
        ["router", "Register hosts", "1 → 3 healthy", "The balancer adds each new instance after its readiness check passes."],
      ],
    },
    {
      component: "the failover path",
      stages: [
        ["check", "Probe workers", "Node 2 failed", "A health check detects that the second worker has stopped responding."],
        ["router", "Remove target", "Nodes 1 and 3", "Only healthy workers receive new requests. They have less combined capacity than the incoming load."],
        ["worker", "Replace node", "1 replacement", "The controller provisions a replacement to recover the missing capacity."],
      ],
    },
    {
      component: "the expanded pool",
      stages: [
        ["incoming", "Receive load", "30,000 requests/s", "The same endpoint now serves six healthy workers."],
        ["router", "Spread requests", "6 destinations", "The balancer selects a worker for each incoming request."],
        ["compute", "Check distribution", "5,000 per worker", "With even distribution, each worker handles one sixth of the total traffic."],
      ],
    },
  ],
  "load-balancers": [
    {
      component: "round robin",
      stages: [
        ["lookup", "Read pool", "1 · 2 · 3 · 4", "The balancer builds an ordered list of healthy destinations."],
        ["compute", "Read cursor", "Position 0", "Index zero points to server 1, the first entry in the list."],
        ["router", "Move cursor", "1 → 2", "The request goes to server 1. The next request starts at server 2 and the cursor wraps after server 4."],
      ],
    },
    {
      component: "least connections",
      auto: true,
      stages: [
        ["lookup", "Read counters", "12 · 45 · 5 · 28", "Each number counts open connections on one healthy server, in order."],
        ["compute", "Find minimum", "min = 5", "The balancer compares the counters and picks the smallest value, which belongs to server 3."],
        ["router", "Open connection", "Server 3 · 5 → 6", "The new connection increases the chosen server’s count until that connection closes."],
      ],
    },
    {
      component: "Layer 7 routing",
      stages: [
        ["lookup", "Parse path", "/api/orders", "The HTTP router reads the path from the incoming request."],
        ["check", "Match prefix", "/api/*", "The API rule matches. A path starting with /images would select a different pool."],
        ["router", "Choose backend", "API cluster", "The balancer forwards the request to a healthy instance within the selected pool."],
      ],
    },
    {
      component: "the health checker",
      stages: [
        ["clock", "Run probe", "GET /healthz", "Every five seconds the checker asks each server for its health status."],
        ["compute", "Count failures", "Server 2 · 3 of 3", "Three consecutive failures reach the configured threshold."],
        ["stop", "Remove server", "Pool 1 · 3 · 4", "The balancer skips server 2 until successful probes qualify it to rejoin."],
      ],
    },
  ],
} satisfies Sequences;
