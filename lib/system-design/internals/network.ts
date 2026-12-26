import type { Sequences } from "./types";

export const network = {
  "client-server-architecture": [
    {
      component: "the browser",
      stages: [
        ["incoming", "Parse URL", "https://api.example.com/", "The browser separates the scheme, hostname and path."],
        ["lookup", "Find address", "api.example.com", "The resolver checks cached addresses before making a DNS query."],
        ["network", "Prepare socket", "TCP · port 443", "The browser pairs the destination address with the HTTPS port."],
      ],
    },
    {
      component: "the TCP handshake",
      stages: [
        ["outgoing", "Send SYN", "Client → server", "The client asks to open a connection and supplies a starting sequence number."],
        ["incoming", "Receive SYN-ACK", "Server → client", "The server acknowledges the first byte position and announces its own."],
        ["check", "Confirm", "ACK", "The final acknowledgement establishes the connection. HTTPS also needs a TLS handshake."],
      ],
    },
    {
      component: "the HTTP request",
      stages: [
        ["write", "Build request", "GET / HTTP/1.1", "The browser specifies which resource it wants and how to retrieve it."],
        ["document", "Add headers", "Host: api.example.com", "The host header identifies the site even if several sites share an address."],
        ["outgoing", "Send bytes", "Request stream", "The transport carries the request to the server in order."],
      ],
    },
    {
      component: "the web server",
      auto: true,
      stages: [
        ["lookup", "Parse request", "GET /", "The HTTP parser separates the method, path and headers from the incoming bytes."],
        ["router", "Match route", "GET / → home()", "The router checks its route table and chooses the handler for the home page."],
        ["worker", "Build page", "index.html", "The handler loads the content and prepares the HTML that will go into the response."],
      ],
    },
    {
      component: "the HTTP response",
      stages: [
        ["write", "Set status", "HTTP/1.1 200 OK", "The server marks the request as successful."],
        ["document", "Describe body", "Content-Type: text/html", "The response headers tell the browser to interpret the body as HTML."],
        ["outgoing", "Stream body", "HTML bytes", "The server sends the page over the connection. The browser can begin parsing before it has all the bytes."],
      ],
    },
    {
      component: "the rendering engine",
      stages: [
        ["lookup", "Parse HTML", "DOM tree", "The parser turns tags into a tree of elements and text nodes."],
        ["compute", "Compute layout", "Boxes and positions", "The browser applies styles and measures where each element fits."],
        ["display", "Paint pixels", "Visible page", "The browser draws the boxes and composites them into the page you see."],
      ],
    },
  ],
  "ip-address": [
    {
      component: "the network interface",
      stages: [
        ["lookup", "Read settings", "192.168.1.10", "The laptop reads the private address assigned to its network interface."],
        ["compute", "Apply mask", "255.255.255.0", "The mask identifies which bits describe the local network."],
        ["router", "Choose route", "192.168.1.0/24", "The routing table sends local traffic directly and other traffic to a gateway."],
      ],
    },
    {
      component: "the subnet check",
      stages: [
        ["incoming", "Read destination", "192.168.1.15", "The laptop wants to reach a phone on the same Wi-Fi network."],
        ["compute", "Compare prefixes", "192.168.1 = 192.168.1", "Both addresses share the first 24 bits, so the destination is on the local link."],
        ["network", "Deliver locally", "ARP → MAC", "The laptop finds the phone’s link-layer address and sends the frame directly."],
      ],
    },
    {
      component: "the private network",
      stages: [
        ["incoming", "Address packet", "10.0.0.5", "The destination is the database server on another private subnet."],
        ["lookup", "Check routes", "10.0.0.0/24", "The router looks for a matching route inside the organization."],
        ["router", "Forward locally", "Private link", "With an internal route, the packet reaches the database without a public address."],
      ],
    },
    {
      component: "the NAT gateway",
      auto: true,
      stages: [
        ["incoming", "Read source", "192.168.1.10:5100", "The gateway identifies the laptop and its source port."],
        ["write", "Save mapping", "5100 ↔ 6200", "The translation table reserves an external port and remembers which local socket owns it."],
        ["outgoing", "Rewrite source", "203.0.113.1:6200", "The packet leaves with the gateway address. Replies to that port map back to the laptop."],
      ],
    },
  ],
  "dns": [
    {
      component: "the browser cache",
      stages: [
        ["incoming", "Read hostname", "www.google.com", "The browser extracts the hostname and requests an IPv4 address."],
        ["lookup", "Find record", "www.google.com · A", "The browser and operating system check for an unexpired answer."],
        ["outgoing", "Ask resolver", "Cache miss", "No usable answer exists locally, so the device forwards the question."],
      ],
    },
    {
      component: "the DNS resolver",
      stages: [
        ["incoming", "Read question", "A · www.google.com", "The recursive resolver receives the name and record type from the browser."],
        ["memory", "Check cache", "No fresh record", "It checks stored answers and referrals before starting a new lookup."],
        ["router", "Start lookup", "Root zone · .", "With no cached delegation in this example, it asks a root nameserver."],
      ],
    },
    {
      component: "the root nameserver",
      stages: [
        ["lookup", "Read suffix", ".com", "The root server checks which top-level zone covers the requested name."],
        ["database", "Find delegation", "com. NS", "The root zone holds a set of nameservers for the .com registry."],
        ["outgoing", "Return referral", ".com nameservers", "The resolver learns where to send the next question. It still needs the website address."],
      ],
    },
    {
      component: "the .com registry",
      stages: [
        ["lookup", "Read domain", "google.com", "The registry matches the requested name to a delegated domain."],
        ["database", "Find NS records", "google.com · NS", "The registry looks up the authoritative nameservers for this domain."],
        ["outgoing", "Refer resolver", "Authoritative DNS", "The resolver can now ask a nameserver that holds the domain’s records."],
      ],
    },
    {
      component: "authoritative DNS",
      auto: true,
      stages: [
        ["incoming", "Read question", "www.google.com · A", "The nameserver receives a request for the host’s IPv4 record."],
        ["lookup", "Search zone", "google.com", "It finds the host in its zone data and reads the matching record and its lifetime."],
        ["outgoing", "Send answer", "142.250.190.78", "The resolver receives the example address and a time limit for reusing it."],
      ],
    },
    {
      component: "the resolver cache",
      stages: [
        ["incoming", "Read answer", "142.250.190.78", "The resolver pairs the returned address with the original question."],
        ["clock", "Set expiry", "TTL · 300 s", "It records an expiration time so later queries can reuse the answer while it is fresh."],
        ["outgoing", "Reply to client", "A · 142.250.190.78", "The answer goes back to the browser, which can now connect to the site."],
      ],
    },
    {
      component: "the browser connection",
      stages: [
        ["lookup", "Use answer", "142.250.190.78", "The browser uses the returned IP address as its network destination."],
        ["network", "Connect", "Port 443", "It opens a connection and negotiates HTTPS using the original hostname."],
        ["display", "Load page", "www.google.com", "The browser requests the page and renders the response. DNS supplied only the address."],
      ],
    },
  ],
  "proxy-reverse-proxy": [
    {
      component: "the reverse proxy",
      stages: [
        ["secure", "End TLS", "HTTPS · 443", "The proxy accepts the public connection and reads the request after TLS processing."],
        ["memory", "Check cache", "GET /logo.svg", "A fresh local copy could satisfy the request without contacting the origin."],
        ["router", "Choose upstream", "Web server A", "On a miss, the proxy forwards the request and relays the origin’s response."],
      ],
    },
    {
      component: "the gateway proxy",
      auto: true,
      stages: [
        ["check", "Check identity", "Access token", "The gateway verifies the token and checks permission to read orders."],
        ["compute", "Apply quota", "Request allowed", "A counter or token bucket determines whether the caller is within its limit."],
        ["router", "Resolve service", "/orders → Orders", "The route table maps the public path to an internal service endpoint."],
      ],
    },
    {
      component: "the traffic distributor",
      stages: [
        ["lookup", "List backends", "Instances 1–4", "The balancer reads its pool of registered application servers."],
        ["check", "Remove failures", "Healthy set", "Health checks determine which instances are eligible for this request."],
        ["outgoing", "Forward request", "Next healthy node", "Round robin moves the cursor so successive requests go to different instances."],
      ],
    },
  ],
  "latency": [
    {
      component: "a local round trip",
      stages: [
        ["outgoing", "Send packet", "50 km", "The request leaves the client and travels a short distance through the network."],
        ["queue", "Wait and process", "Router buffers", "Even short links add delay while packets wait and network devices process them."],
        ["clock", "Measure return", "5 ms RTT", "The timer stops when the reply arrives. This includes travel in both directions."],
      ],
    },
    {
      component: "the fiber link",
      stages: [
        ["incoming", "Estimate path", "4,000 km", "The distance between the cities sets a lower bound on the travel time."],
        ["compute", "Divide by speed", "≈ 20 ms one way", "At roughly 200,000 km per second in fiber, this path takes about 20 ms before other delays."],
        ["clock", "Add return trip", "≈ 40 ms minimum", "The return path doubles the travel time. Routing and processing bring this example to 50 ms."],
      ],
    },
    {
      component: "the overseas route",
      stages: [
        ["router", "Cross networks", "London → Tokyo", "The route follows available fiber links, which can be much longer than a straight line."],
        ["queue", "Buffer packets", "Multiple hops", "At each hop a packet may wait behind other traffic before transmission."],
        ["clock", "Measure reply", "220 ms RTT", "The round trip includes both long-distance travel and all intermediate delays."],
      ],
    },
    {
      component: "the router queue",
      auto: true,
      stages: [
        ["incoming", "Receive burst", "Busy output link", "Packets arrive faster than the outgoing link can transmit them."],
        ["queue", "Wait in buffer", "80 ms queued", "A packet waits while the router drains earlier traffic. A larger buffer can increase this wait."],
        ["clock", "Observe delay", "380 ms RTT", "Long waits in either direction inflate the round trip. The slowest requests take even longer."],
      ],
    },
  ],
} satisfies Sequences;
