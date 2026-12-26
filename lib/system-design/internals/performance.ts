import type { Sequences } from "./types";

export const performance = {
  "caching": [
    {
      component: "the Redis lookup",
      stages: [
        ["incoming", "Build key", "user:42", "The app converts the requested user ID into a cache key."],
        ["memory", "Check entry", "Cache hit", "Redis finds the key in memory and checks that it has not expired."],
        ["outgoing", "Return data", "0.5 ms", "The app answers directly from the cached value. PostgreSQL does no work."],
      ],
    },
    {
      component: "a cache miss",
      auto: true,
      stages: [
        ["memory", "Look up key", "user:99 · miss", "Redis reports that it has no entry for this user."],
        ["database", "Read row", "Postgres · 15 ms", "The app fetches the missing row from the source database."],
        ["write", "Fill cache", "TTL · 3600 s", "The app stores the result in Redis for one hour and returns it to the caller."],
      ],
    },
    {
      component: "the LRU policy",
      stages: [
        ["lookup", "Check capacity", "4 of 4 slots", "A new entry needs space and the cache is already full."],
        ["stop", "Evict oldest", "user:10 · 120 s", "David’s record has gone unused the longest, so this LRU example removes it."],
        ["write", "Insert entry", "user:99", "The new record starts at the most recently used end of the list."],
      ],
    },
  ],
  "denormalization": [
    {
      component: "the join plan",
      stages: [
        ["database", "Find order", "orders", "The database reads the order and retrieves its user and product IDs."],
        ["lookup", "Join user", "users.id", "The first join uses the user ID to find the customer’s name."],
        ["lookup", "Join product", "2 joins · 45 ms", "The second join resolves the product ID. The result includes both names."],
      ],
    },
    {
      component: "the order read",
      stages: [
        ["incoming", "Read ID", "Order key", "The app asks for an order and the names to display with it."],
        ["database", "Fetch row", "orders_denormalized", "The same row already contains a copy of the customer and product names."],
        ["outgoing", "Return order", "0 joins · 1.2 ms", "The database can serve the view in a single lookup."],
      ],
    },
    {
      component: "the change stream",
      auto: true,
      stages: [
        ["write", "Edit email", "1 user row", "A user changes their email. Copies in old order records still contain the previous address."],
        ["queue", "Publish change", "CDC → Kafka", "A change data capture connector reads the committed update and emits an event."],
        ["worker", "Update copies", "500 order rows", "A consumer updates every matching order. Until it finishes, some readers can see the old email."],
      ],
    },
  ],
  "cap-theorem": [
    {
      component: "replication",
      stages: [
        ["write", "Store value", "A · X = 5", "Node A records a write for key X."],
        ["network", "Replicate", "A → B", "An open network link carries the update to the second replica."],
        ["check", "Compare reads", "A = B = 5", "Node B applies the change. Both replicas now return the same value."],
      ],
    },
    {
      component: "a network partition",
      auto: true,
      stages: [
        ["stop", "Lose link", "A ↛ B", "The link fails while both nodes are still running."],
        ["write", "Write locally", "A · X = 10", "Node A receives the update and records the new value in this example."],
        ["clock", "Wait for sync", "B · X = 5", "The update cannot cross the partition. B still holds the earlier value."],
      ],
    },
    {
      component: "a consistent read",
      stages: [
        ["incoming", "Request X", "Read at B", "The client asks isolated node B for the current value."],
        ["check", "Check freshness", "No quorum", "B cannot reach enough replicas to establish that its local value is current."],
        ["stop", "Refuse read", "HTTP 503", "This service chooses consistency and declines to return a potentially stale value."],
      ],
    },
    {
      component: "an available read",
      stages: [
        ["incoming", "Request X", "Read at B", "A client reaches B while it is still cut off from A."],
        ["database", "Read locally", "X = 5", "The local replica has an older version and the service permits stale reads."],
        ["outgoing", "Serve value", "B → 5", "The client gets an immediate answer even though A already holds 10."],
      ],
    },
  ],
  "blob-storage": [
    {
      component: "a binary column",
      stages: [
        ["incoming", "Accept file", "Video bytes", "The application passes the file contents into the database."],
        ["database", "Store bytes", "BYTEA · 500 GB", "Large binary values increase the amount of data PostgreSQL must manage."],
        ["clock", "Back up files", "8 hours", "Backups must copy the stored files alongside the small application records."],
      ],
    },
    {
      component: "object storage",
      stages: [
        ["write", "Upload bytes", "S3 object", "Object storage holds the large file under a unique object key."],
        ["database", "Save pointer", "120 B row", "PostgreSQL stores only the object location and metadata."],
        ["lookup", "Retrieve file", "Object URL", "The app finds the pointer and obtains the file from the object store when needed."],
      ],
    },
    {
      component: "a direct upload",
      auto: true,
      stages: [
        ["check", "Approve upload", "Object key", "The API checks the user’s permission to write to a specific location."],
        ["secure", "Issue URL", "Presigned PUT", "The backend grants a time-limited upload to that key and sends the URL to the browser."],
        ["outgoing", "Send bytes", "2.4 GB → S3", "The browser sends the file straight to storage. The backend handles only the small authorization request."],
      ],
    },
  ],
} satisfies Sequences;
