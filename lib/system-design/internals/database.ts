import type { Sequences } from "./types";

export const database = {
  "indexing": [
    {
      component: "a table scan",
      stages: [
        ["lookup", "Read predicate", "id = 70", "Without a usable index, the engine has no direct pointer to the matching row."],
        ["database", "Read pages", "Sequential scan", "The scan brings pages into the buffer pool and examines their rows."],
        ["check", "Filter results", "1,000,000 pages", "The illustrated scan tests each row and retains only matches."],
      ],
    },
    {
      component: "a B-tree search",
      auto: true,
      stages: [
        ["lookup", "Read root", "70 > 50", "The root separator sends the search to its right-hand child."],
        ["router", "Follow branch", "70 < 75", "The next page narrows the search to keys below 75. The engine takes the left pointer."],
        ["database", "Find leaf", "Key 70 · page 3", "The leaf contains the matching index entry and a row location. Fetching the full row can require another read."],
      ],
    },
    {
      component: "an index update",
      stages: [
        ["incoming", "Insert key", "id = 95", "The engine locates the leaf that should hold the new key."],
        ["write", "Split full page", "1 leaf → 2 leaves", "If there is no room, the engine moves part of the leaf into a new page."],
        ["database", "Update parent", "New separator", "A parent entry points to the new leaf. The extra writes are part of maintaining an index."],
      ],
    },
  ],
  "replication": [
    {
      component: "the database leader",
      stages: [
        ["incoming", "Receive write", "INSERT or UPDATE", "The leader validates the statement and stages the changed row."],
        ["write", "Log change", "Transaction log", "The database records the change in the local log so it can be recovered and replicated."],
        ["outgoing", "Acknowledge", "Local commit", "With asynchronous replication, a successful local commit can be acknowledged before followers apply it."],
      ],
    },
    {
      component: "the replication stream",
      auto: true,
      stages: [
        ["lookup", "Read log", "Next log position", "Each follower tracks the last log position it has processed."],
        ["network", "Send changes", "Replica 1 + 2", "The leader streams ordered changes to each follower independently."],
        ["write", "Replay changes", "15–40 ms lag", "Each replica applies entries locally. A read during the delay can still see an older value."],
      ],
    },
    {
      component: "the read router",
      stages: [
        ["incoming", "Classify request", "SELECT", "The router identifies a read that can tolerate replication lag."],
        ["check", "Check replicas", "Healthy readers", "The router excludes unavailable readers and can check their replay positions."],
        ["router", "Dispatch read", "90% offloaded", "In this example, replicas serve nine out of ten reads, reducing work on the leader."],
      ],
    },
    {
      component: "leader failover",
      stages: [
        ["clock", "Detect outage", "Leader unavailable", "Missing heartbeats trigger the cluster’s failure detector."],
        ["check", "Elect successor", "Replica 1", "The cluster chooses an eligible replica and prevents the former leader from accepting conflicting writes."],
        ["router", "Redirect writes", "New leader", "Clients reconnect to the promoted node. Other replicas follow its log."],
      ],
    },
  ],
  "sharding": [
    {
      component: "the shard router",
      auto: true,
      stages: [
        ["incoming", "Read shard key", "user_id = 42", "The query includes the field used to distribute user rows."],
        ["compute", "Compute bucket", "42 % 3 = 0", "This example uses the ID modulo three to choose a zero-based bucket."],
        ["router", "Send query", "Shard 1", "Bucket zero maps to the first shard. The other two shards do no work for this lookup."],
      ],
    },
    {
      component: "a range lookup",
      stages: [
        ["lookup", "Read bounds", "Order ID range", "The router extracts the lower and upper bounds of the requested interval."],
        ["check", "Compare ranges", "1M–2M", "The partition map indicates which shard owns each interval of order IDs."],
        ["database", "Scan partition", "Shard 2", "Only the second shard overlaps this example range, so it runs the local scan."],
      ],
    },
    {
      component: "scatter and gather",
      stages: [
        ["lookup", "Check filter", "email = user@test.com", "The email filter lacks the user ID the router needs to pick a shard."],
        ["network", "Fan out", "3 parallel reads", "Without a separate email index, each shard must search its own rows."],
        ["compute", "Merge results", "3 replies → 1 result", "The router combines the responses. The slowest shard can determine the wait time."],
      ],
    },
  ],
  "vertical-partitioning": [
    {
      component: "a wide table row",
      stages: [
        ["lookup", "Request fields", "Name and email", "The query only needs a small part of a user profile."],
        ["database", "Read wide row", "10,174 bytes", "Profile data dominates the row size even though these fields are rarely read."],
        ["memory", "Check page fit", "8 KB page", "A row this large cannot fit inline on a single page. An engine may use overflow storage."],
      ],
    },
    {
      component: "the column split",
      auto: true,
      stages: [
        ["lookup", "Group hot fields", "ID, name, email, role", "The schema separates columns used by most queries from large, rarely used fields."],
        ["write", "Store core row", "users_core · 174 B", "The small table keeps a compact set of frequently requested values."],
        ["database", "Link profile", "users_profile · 10 KB", "Both tables share the same user ID, so the full profile can be reconstructed when needed."],
      ],
    },
    {
      component: "the buffer pool",
      stages: [
        ["lookup", "Choose table", "users_core", "The query planner can answer the request using only the narrow table."],
        ["memory", "Reuse page", "46 core rows", "With the example page layout, a single cached page contains dozens of compact rows."],
        ["outgoing", "Return fields", "No profile read", "The database returns names and emails without loading the large profile fields."],
      ],
    },
  ],
} satisfies Sequences;
