---
title: "IP Addresses, Illustrated: From Addressing to Routing"
sidebar_label: "IP Address"
description: A visual guide to IPv4, classful addressing, CIDR, public and private addresses, NAT, IPv6, special-purpose addresses, and how routers use IP prefixes and BGP.
last_update:
  date: 2026-03-27
keywords:
  [
    "Networks",
    "IP Address",
    "IPv4",
    "IPv6",
    "CIDR",
    "NAT",
    "Subnet",
    "Subnet Mask",
    "Routing",
    "BGP",
    "DHCP",
    "Public IP",
    "Private IP",
    "Classful Addressing",
  ]
tags: [Networks]
---

## **Introduction** {#前言}

Every browser request, every app you open on your phone, and every packet in a video call relies on an addressing system that can pick the right destination out of billions of devices. At the heart of it is the **IP address (Internet Protocol address)**.

IPv4 dates back to the 1970s and still carries a great deal of internet traffic. IPv6 was designed in the 1990s to deal with IPv4 exhaustion. With its address space, there's room for every fridge and doorbell sensor to have a globally unique address. This note covers how those addresses are laid out, who allocates them, how private networks coexist with the public internet, and how packets find their way from one router to the next.

<br/>

## **IP Addresses: How We Identify Destinations on a Network** {#ip-address網路世界的定址基礎}

An IP address is a numeric label assigned to a **network interface**. A device can have more than one, and routers use the destination label to work out where to forward each packet. As I mentioned in my [OSI model notes](./02-osi-model.md), IP lives at **layer 3 (the network layer)**. A layer 2 MAC address identifies an interface on the local link. An IP address is a logical address that lets us route traffic across networks.

An **IPv4** address is 32 bits, written as four decimal numbers, like `192.168.1.1`. That's about 4.3 billion possible addresses. It looked like plenty at the time. Then came smartphones and internet-connected everything. An **IPv6** address is 128 bits, written in groups of hexadecimal digits, like `2001:db8::1`. The address space has about 3.4 × 10³⁸ possibilities. I'll spend most of this note on IPv4 because the choices it made explain a lot about how addressing works today. We'll come back to IPv6 notation and coexistence later.

<br/>

## **IPv4 Address Format and How It Evolved** {#ipv4-的地址格式與歷史演進}

### **The 32-Bit Address** {#32-位元的地址結構}

An IPv4 address is a **32-bit binary number**. To make it easier to read, we split it into four 8-bit groups called **octets**, write each one in decimal, and separate them with dots. This is **dotted-decimal notation**. Each octet has 256 possible values, from 0 through 255, so we get addresses like `192.168.1.100`.

![An IPv4 address split into four 8-bit octets](@site/docs/20-Networks/assets/ip-ipv4-address-structure.svg#en)

Thirty-two bits give us 2³², or roughly **4.3 billion**, possible addresses. When IPv4 was being designed and ARPANET had only a small number of connected computers, that sounded generous. Who would have pictured people carrying several connected devices, appliances at home going online, and cloud providers running millions of virtual machines?

### **The Network Portion and the Host Portion** {#地址的組成network-portion-與-host-portion}

An IP address has two parts: the **network portion** and the **host portion**. Think of a phone number. The area code gets you to the right region, and the rest identifies the subscriber. In the same way, the network portion identifies the network and the host portion identifies an interface within it.

That hierarchy makes routing practical. A router can forward a packet based on the destination's **network prefix** without keeping track of every individual device. The destination network takes care of the final delivery. It's like a courier sorting parcels by ZIP code and leaving the street addresses to the local driver.

But where do we draw the line between the two portions? One of the first answers was **classful addressing**.

### **Early IPv4 Allocation and Classful Addressing** {#早期的分配方式classful-addressing}

Under the original IPv4 scheme from 1981 (RFC 791), the **leading bits** determined an address's class. Each class had a fixed boundary between its network and host portions.

![IPv4 address classes and their default masks](@site/docs/20-Networks/assets/ip-address-classes.svg#en)

- **Class A** starts with `0`. The first octet of `10.0.0.1` is `00001010`, so it falls into Class A. The first 8 bits form the network portion and the remaining 24 bits form the host portion. The default mask is `255.0.0.0` (/8). A network the size of `10.0.0.0/8` has room for 16,777,214 host addresses. There are 128 possible Class A patterns. With `0.0.0.0/8` and `127.0.0.0/8` set aside, 126 ordinary network numbers remain, from 1 through 126.
- **Class B** starts with `10`, putting the first octet in the range 128–191. In `172.16.0.1`, that octet is `10101100`. The default mask is `255.255.0.0` (/16). Class B had 16,384 possible networks, each with 65,534 host addresses, a size intended for mid-sized organizations.
- **Class C** starts with `110`, putting the first octet in the range 192–223. In `192.168.1.1`, that's `11000000`. The default mask is `255.255.255.0` (/24). There were over two million possible networks, each with just 254 host addresses, a better fit for small networks.
- **Class D** starts with `1110` (224–239). This space is reserved for **multicast**, where a packet is addressed to a group of receivers.
- **Class E** starts with `1111` (240–255). This space was historically reserved. The last address, `255.255.255.255`, has the special role of limited broadcast. The chart leaves `127.0.0.0/8` out of the ordinary Class A ranges because it's reserved for loopback.

### **Subnet Masks: Drawing the Network Boundary** {#subnet-mask明確劃定網路邊界}

Those default subnet masks tell you which bits belong to the network. A **subnet mask** is a 32-bit value made up of consecutive `1` bits for the network and consecutive `0` bits for the hosts.

To get the network address, apply a bitwise **AND** to the IP address and the mask. Here's `192.168.1.100` with a mask of `255.255.255.0`.

```
IP:   11000000.10101000.00000001.01100100  (192.168.1.100)
Mask: 11111111.11111111.11111111.00000000  (255.255.255.0)
AND:  11000000.10101000.00000001.00000000  (192.168.1.0)  ← Network address
```

The result, `192.168.1.0`, is the **network address**. The same operation gives that result for any address in the same /24. A device can use its subnet information to decide whether to deliver a packet locally or send it to a router.

A subnet mask and a CIDR prefix length say the same thing. `255.255.255.0` is `/24` because it has 24 ones. `255.255.0.0` is `/16`, and `255.0.0.0` is `/8`. The shorter notation raises a good question. If we can write any prefix length, why limit ourselves to those three?

<br/>

## **CIDR: More Flexible Address Allocation** {#cidr彈性的現代分配方案}

### **The Problem with Classful Addressing** {#classful-addressing-的致命缺陷}

Classful addressing offered three sizes for ordinary networks. A /8 gave you about 16.7 million host addresses, a /16 about 65,000, and a /24 just 254. There was a lot of room between those sizes and no way to ask for it.

Imagine a company that needs addresses for 1,000 devices. A Class C /24 is too small. The next size up, a Class B /16, gives it 65,534 host addresses. That leaves 64,534 unused, or about **98.5%** of the allocation. With just 16,384 possible Class B networks, demand from organizations needing hundreds or a few thousand addresses put that part of the pool under pressure. **CIDR**, first specified in RFC 1519 in 1993, gave us a way out.

### **Prefix Notation and Flexible Boundaries** {#前綴表示法與任意位元分割}

**CIDR (Classless Inter-Domain Routing)** drops the fixed classes. An IPv4 prefix can have any length from 0 through 32, written as `address/prefix-length`. For example, `192.168.1.0/24`, `10.0.0.0/22`, and `172.16.0.0/12` are all valid prefixes.

Back to our 1,000 devices. A `/22` leaves 32 − 22 = 10 host bits, which gives us 2¹⁰ = 1,024 addresses. Set aside the network and broadcast addresses and we still have 1,022 host addresses. That's much closer to what we actually need. We can choose bit 22, 18, or 27 based on the network we're building.

### **Network and Broadcast Addresses** {#network-address-與-broadcast-address}

On a conventional IPv4 subnet, the **network address** has all its host bits set to `0` and identifies the subnet itself. The **broadcast address** has all those bits set to `1`. A packet sent there can reach all hosts on the subnet.

![The network address, usable range, and broadcast address of a /24](@site/docs/20-Networks/assets/ip-cidr-breakdown.svg#en)

Take `192.168.1.0/24`. Eight host bits give us 256 addresses. `192.168.1.0` identifies the network and `192.168.1.255` is the broadcast address. That leaves 254 addresses, from `192.168.1.1` through `192.168.1.254`, to assign to hosts.

:::tip A quick way to count host addresses
For a conventional IPv4 subnet with prefix length `N`, the count is **2^(32 − N) − 2**. A /24 has 254, a /22 has 1,022, and a /30 has 2. A /31 on a point-to-point link is an exception under RFC 3021. Both addresses are usable there.
:::

### **Common CIDR Blocks at a Glance** {#常用-cidr-區塊速查表}

Here's how the masks and host counts line up for a few prefixes you'll see when building or operating a network.

![Common CIDR prefix lengths, subnet masks, and address counts](@site/docs/20-Networks/assets/ip-cidr-reference-table.svg#en)

A `/32` leaves zero host bits and identifies exactly one IP address. Use it in a routing or firewall rule when you want to match one address. `/0` is the other extreme. With zero prefix bits to match, `0.0.0.0/0` matches any IPv4 destination. It's the **default route**, the one you fall back to if nothing more specific matches.

### **Example: Subnetting a VPC** {#以-vpc-子網路劃分為例}

CIDR shows up every day in cloud infrastructure. Say you create an AWS VPC with `10.0.0.0/16`. The first 16 bits, or `10.0`, stay fixed, and the remaining 16 give the VPC a range of 65,536 addresses, from `10.0.0.0` through `10.0.255.255`.

Now divide it into /24 subnets. For `10.0.1.0/24`, the first three octets identify the subnet and the last octet varies. AWS reserves the first four and last addresses in this subnet, so there are 251 assignable addresses, from `10.0.1.4` through `10.0.1.254`.

Think of the /16 as a neighborhood and each /24 as a street. You might put web servers on `10.0.1.0/24`, databases on `10.0.2.0/24`, and internal services on `10.0.3.0/24`. You can associate different route tables and network ACLs with those subnets, then use security groups on resources' network interfaces to control which connections they allow.

<br/>

## **Public and Private IP Addresses** {#公有-ip-與私有-ip}

CIDR made the 4.3 billion IPv4 addresses go farther, but the pool is still finite. Who decides where those addresses go?

### **How Addresses Are Allocated: IANA → RIR → ISP** {#全球地址分配體系iana--rir--isp}

At the top is **IANA (Internet Assigned Numbers Authority)**. It manages the top-level address space, maintains special-purpose address registries, and allocates large blocks to five **regional internet registries (RIRs)**. ARIN serves the United States, Canada, and parts of the Caribbean, RIPE NCC serves Europe, the Middle East, and parts of Central Asia, **APNIC serves the Asia-Pacific region, including Taiwan**, LACNIC serves Latin America and parts of the Caribbean, and AFRINIC serves Africa. RIRs allocate blocks to organizations such as internet service providers, which in turn assign addresses to customers.

:::info What's an ISP?
An **ISP (internet service provider)** is the company that sells you internet access. In Taiwan, examples include Chunghwa Telecom, Taiwan Mobile, and Far EasTone. When you sign up for home internet, the provider might give you a public address, or it might put your connection behind its own NAT.
:::

### **Private Addresses: Space Set Aside for Local Networks** {#私有地址保留給內網的專屬空間}

Something that puzzled me at first was how my laptop and phone got addresses at home. If ISPs and organizations already have the public addresses, is there really enough room for every device in every household to have one of its own?

Most devices don't have public IPv4 addresses of their own. **RFC 1918** sets aside three ranges for private networks. These addresses aren't globally routed and can be reused on separate networks.

- `10.0.0.0/8` (about 16.7 million addresses)
- `172.16.0.0/12` (about 1 million addresses)
- `192.168.0.0/16` (about 65,000 addresses)

These ranges sit outside the public allocation pool. Two households can both use `192.168.1.x` without getting in each other's way. It's like having a Room 301 in two different buildings. The room number only needs to be unique inside its own building.

:::warning
Your router's WAN address can be private too. ISPs using **carrier-grade NAT (CGNAT)** can assign an address from the shared `100.64.0.0/10` range, or use RFC 1918 space in some deployments. In that case, port forwarding on your home router only opens its own NAT. The ISP's NAT is still in the way.
:::

### **Static and Dynamic Addresses** {#靜態-ip-與動態-ip}

An ISP can assign a **dynamic address** from a pool. The address can change after a reconnect or a reassignment, so the one you have this month might go to a neighbor next month. A **static address** stays assigned to you, often at an extra cost. That makes it easier to host a service that people need to reach from outside your network.

Say you're running a home server and your public address changes from `203.x.x.x` to `210.x.x.x` when your router reconnects. A connection to the old address no longer reaches you. With **DDNS (Dynamic DNS)**, a client on the router can update a DNS name such as `myhome.ddns.net` when the address changes. People use the name, and it points to the new address once the DNS update takes effect. DDNS gives you a stable name for a reachable public address. It can't open a path through CGNAT.

Static and dynamic can describe your **private address** too. A home device can get one from the router's DHCP server or use a manually configured address. For a home server, a DHCP reservation is another way to keep the private address stable. If your port forwarding rule says “send incoming port 80 to `192.168.1.100:80`,” you want the server to keep `192.168.1.100` the next time it boots.

So where do the other devices on your home network get their addresses? That's DHCP's job.

### **DHCP: Getting an IP Address Automatically** {#dhcpip-地址的自動配發機制}

**DHCP (Dynamic Host Configuration Protocol)** supplies IP configuration to a device when it joins a network. If the network has a DHCP service, the device can get those settings automatically.

A new IPv4 lease follows four steps, often called **DORA**. The device broadcasts a **Discover** to `255.255.255.255` from `0.0.0.0` because it doesn't have an address yet. A DHCP server sends an **Offer** with an address and a lease duration. The device broadcasts a **Request** selecting the offer, and the server sends an **Acknowledgment** confirming the lease.

DHCP can hand out more than the address. The **subnet mask** tells the device which network it's on. The **default gateway** tells it where to send packets for other networks. The **DNS server addresses** let it look up names. A typical home router does two jobs here: DHCP hands out private addresses, and NAT translates them for traffic going out to the internet.

:::note
DHCP deserves a note of its own. Here I'm only looking at how it fits into IP address allocation.
:::

### **NAT: How Private Addresses Reach the Internet** {#nat讓私有地址連上網際網路}

My laptop has a private address, and the public internet doesn't route that address. Yet I can browse the web from my Wi-Fi. The piece in the middle is **NAT (Network Address Translation)**.

When the laptop at `192.168.1.2:54321` sends a request to Google, the router rewrites the source address and port to a public pair, say `203.x.x.x:40001`. That's **source NAT (SNAT)** with port translation. The router records the mapping `192.168.1.2:54321 ↔ 203.x.x.x:40001` in its connection tracking table. Google sees the public pair and sends the reply there. The router looks up the mapping, restores the laptop's private destination address and port, and forwards the reply.

![A home router translates the source IP address and port, then reverses the mapping for the reply](@site/docs/20-Networks/assets/ip-nat-operation.svg#en)

For a new connection coming the other way, such as someone visiting a web server at home, you need **destination NAT (DNAT)** or port forwarding. The rule might say “forward public port 80 to `192.168.1.100:80`.” With no existing mapping or forwarding rule, the router has no translation for an unsolicited connection. A home router's stateful firewall can also block unsolicited traffic. NAT and firewall filtering are separate jobs. In an AWS VPC, a public load balancer can accept traffic for EC2 instances in a private subnet, while a public NAT gateway lets those instances initiate outbound connections.

:::info The trade-offs of NAT
NAT helped stretch the IPv4 address pool, but it changes the internet's original idea of **end-to-end transparency**. Routers that translate addresses do more than forward packets. FTP, VoIP, and peer-to-peer protocols get more complicated when they put IP addresses in the payload and those addresses need translating too. Tracking all those mappings also takes state, which can become a bottleneck under load.
:::

<br/>

## **IPv6: The Next Addressing Protocol** {#ipv6下一代定址協定}

NAT bought IPv4 time. IPv6 tackles the shortage itself by providing enough space for devices to have globally unique addresses.

### **The 128-Bit Address Format** {#128-位元的地址格式}

On February 3, 2011, IANA handed its final five /8 blocks to the five RIRs, exhausting the central IPv4 pool. IPv6 had already been specified in RFC 2460 in 1998 as the long-term answer. With **128 bits**, it has 2¹²⁸, or about **3.4 × 10³⁸**, possible addresses. Think grains of sand, then a whole lot more.

An IPv6 address is written as eight groups of 16-bit hexadecimal numbers separated by colons. Here's one in full: `2001:0db8:0000:0000:0000:0000:0000:0001`.

![An IPv6 address split into eight 16-bit groups](@site/docs/20-Networks/assets/ip-ipv6-format.svg#en)

### **Shortening an IPv6 Address** {#縮寫規則}

The full address is a mouthful. First, drop the leading zeros in each group. `0db8` becomes `db8`, and `0000` becomes `0`. We get `2001:db8:0:0:0:0:0:1`. Under RFC 5952, the canonical form replaces the longest run of two or more zero groups with `::`, using the first run if there's a tie. The five zero groups in the middle collapse to give us `2001:db8::1`.

You can only use `::` once. With two of them, you wouldn't know how many groups to put back in each spot.

### **Dual Stack: Running IPv4 and IPv6 Together** {#雙棧dual-stack與-ipv4ipv6-共存}

IPv4 doesn't disappear the moment IPv6 is available. A common way to handle the transition is **dual stack**. An interface can have both IPv4 and IPv6 addresses, and applications can connect over either protocol.

When a hostname has both A (IPv4) and AAAA (IPv6) records, **Happy Eyeballs** helps the client avoid getting stuck on a broken path. RFC 8305 describes ordering the candidate addresses, typically starting with IPv6 when both families are available, and starting additional connection attempts after a short delay if needed. The recommended default delay between attempts is 250 ms. The client keeps the first connection that succeeds. That lets it prefer IPv6 where it works while falling back quickly where it doesn't. By mid-2025, [Google’s IPv6 measurements](https://www.google.com/intl/en/ipv6/statistics.html) showed that roughly half of its users reached Google over IPv6. IPv4 and IPv6 will keep coexisting while older devices, software, and ISP infrastructure are still in use.

With globally unique IPv6 addresses, you generally don't need NAT to share a scarce public address. That's good news for protocols such as FTP, VoIP, and peer-to-peer applications. Whether two endpoints can reach each other still depends on routing and firewall policy.

<br/>

## **Special-Purpose IP Addresses** {#特殊用途的-ip-地址}

Some IPv4 ranges are set aside for specific jobs. When an unfamiliar address turns up in a log or a config file, recognizing one of these can save you a lot of debugging time.

### **127.0.0.1: Loopback** {#127001loopback-位址}

`127.0.0.1` is the usual IPv4 address for `localhost`. Packets sent there loop back inside the operating system and reach a process on the same machine. They never go out through a physical network interface or reach the router.

So when you open `localhost:3000`, you're talking to port 3000 on your own machine, just as you would when testing a local dev server. The whole `127.0.0.0/8` block is reserved for IPv4 loopback, with `127.0.0.1` the usual choice. `localhost` may also resolve to `::1`, the IPv6 loopback address.

### **0.0.0.0: The Wildcard Address** {#0000萬用匹配符}

The same address shows up in three different contexts. When a service binds to `0.0.0.0:8080`, it listens on port 8080 on all local IPv4 interfaces, whether Wi-Fi, Ethernet, or a VPN. Whether another machine can reach it still depends on the firewall and the network. Binding to `127.0.0.1:8080` limits it to IPv4 loopback. As the source of a DHCP Discover, `0.0.0.0` means the device doesn't have an address yet. And in a routing table, `0.0.0.0/0` is the default route. It matches any IPv4 destination if there isn't a more specific route.

### **169.254.x.x: Link-Local Addresses** {#169254xxlink-local-位址}

`169.254.0.0/16` is the IPv4 **link-local** block, also called **APIPA (Automatic Private IP Addressing)** on Windows. If a device can't get a DHCP lease, it may assign itself an address from `169.254.1.0` through `169.254.254.255` and use ARP to check for conflicts. It can still talk to other hosts on the local link. Routers don't forward these packets to other networks.

If you expected a DHCP lease and see `169.254.x.x` instead, that's a clue. Check the cable or Wi-Fi, whether the DHCP service is running, and whether it has any leases left in its pool.

### **255.255.255.255: Limited Broadcast** {#255255255255有限廣播位址}

A packet sent to the **limited broadcast address** `255.255.255.255` goes to hosts on the local link. Routers don't forward it. A **directed broadcast**, such as `192.168.1.255` for `192.168.1.0/24`, targets a specific subnet instead. A router can be configured to forward those, but forwarding is off by default. DHCP Discover is a good example of limited broadcast. A device with no address and no idea where the DHCP server is can call out to the local network.

![Quick reference for loopback, wildcard, link-local, and limited broadcast addresses](@site/docs/20-Networks/assets/ip-special-addresses.svg#en)

<br/>

## **How IP Routing Works** {#ip-路由原理}

Now we know how addresses are put together and where they come from. How does a packet actually find the right destination among all those devices?

### **Hop-by-Hop Forwarding**

As I mentioned in the [OSI notes](./02-osi-model.md), layer 3 lets us address destinations across networks. Routers get packets there using **hop-by-hop forwarding**. An HTTP request from your laptop might pass through a dozen routers. Each one decides where to send the packet next. It's like asking for directions in an unfamiliar city and being told which way to go at the next intersection.

At each routed Ethernet or Wi-Fi hop, the router builds a new layer 2 frame with MAC addresses for the outgoing link. The layer 3 source and destination IP addresses usually stay the same across the path unless something like NAT rewrites them. That's the division of labor between the two layers.

### **Longest Prefix Match** {#最長前綴匹配longest-prefix-match}

A routing table may have several entries that match a destination. **Longest prefix match** tells the router to choose the matching entry with the longest prefix, meaning the most specific one.

![Three routes match 10.0.1.5, with the /24 winning](@site/docs/20-Networks/assets/ip-routing-longest-prefix-match.svg#en)

For destination `10.0.1.5`, suppose the table has `0.0.0.0/0` (the default route), `10.0.0.0/8` (all of `10.x.x.x`), and `10.0.1.0/24` (`10.0.1.0` through `10.0.1.255`). All three match. The /24 wins because it matches more bits. The /0 is there for destinations that don't match anything more specific.

### **TTL and traceroute** {#ttl-機制與-traceroute}

IPv4 has an 8-bit **TTL (Time To Live)** field. Initial values depend on the sender, with 64 common on Linux and macOS and 128 common on Windows. A router decrements TTL by at least one when forwarding. If it expires, the router discards the packet and normally sends back an **ICMP Time Exceeded** message. That keeps a packet from circling a routing loop forever.

![Probes with increasing TTL values reveal successive routers](@site/docs/20-Networks/assets/ip-traceroute-ttl.svg#en)

`traceroute` on macOS or Linux and `tracert` on Windows put that behavior to work. Send a probe with TTL 1, and the first router drops it and can send back its address in the ICMP response. Send one with TTL 2, and the second router can respond. Repeat with larger TTLs until a probe reaches the destination. The outgoing probe can be UDP, ICMP, or TCP depending on the tool and options. An asterisk means a probe timed out. Later hops may still reply.

### **BGP and the Facebook Outage** {#bgp-與-facebook-斷網事件}

Within an organization, routing might be maintained by a protocol like OSPF or IS-IS. Between **autonomous systems (ASes)** on the internet, the protocol is **BGP (Border Gateway Protocol)**. An AS can be operated by an ISP, cloud provider, or large enterprise. Its routers announce prefixes that other networks can reach through it. Other ASes use those announcements and their own policies to choose routes.

On October 4, 2021, a command issued during maintenance to assess backbone capacity disconnected Facebook's data centers. When its authoritative DNS sites could no longer reach the data centers, they withdrew their BGP announcements for the DNS prefixes. Clients lost access to the DNS servers they needed to look up Facebook's domains, on top of the underlying network outage. Internal tools and normal remote access also failed. Engineers had to get onsite and work through physical security controls to restore service. The outage lasted about six hours.

The internet's routing infrastructure spans the globe, yet services depend on other networks having a usable route to them. One maintenance command can make a huge service practically disappear from the internet. That's what made this example stick with me. Knowing how routes get announced and withdrawn explains how an outage that big can happen.

<br/>

## **Network Troubleshooting Toolkit** {#網路診斷工具箱}

Once you know what IP and routing do, these commands become a way to test the stack a layer at a time.

### **ping**

`ping` sends **ICMP Echo Requests** at layer 3 and measures the **round-trip time (RTT)**. `ping google.com` exercises name resolution, ICMP reachability, and basic latency in one go.

```bash
ping google.com          # Sends continuously on Linux/macOS. Stop with Ctrl+C.
ping -c 4 google.com     # Send four probes on macOS/Linux.
ping -n 4 google.com     # Send four probes on Windows.
```

A firewall can block ICMP while the TCP or UDP service still works. If `ping` fails, try `telnet` for the TCP port or `curl` for the web service before deciding the machine is down.

### **traceroute / tracert**

`traceroute` helps narrow down where latency or packet loss starts. If the first few hops take a few milliseconds and the times jump into the hundreds from one point onward, that's a place to investigate. A slow response or `* * *` at a single hop followed by healthy responses can just mean that router rate-limits or filters its own replies.

```bash
traceroute google.com        # macOS / Linux
tracert google.com           # Windows
traceroute -n google.com     # Skip reverse DNS lookups.
```

### **telnet**

`telnet` gives you a quick check of **TCP connectivity** to a port. A blank screen or welcome message can mean the TCP handshake succeeded. `Connection refused` means the attempt was actively rejected, often because nothing is listening or a firewall rejected it. A timeout can mean the packets or replies were dropped. A connection to port 443 checks TCP reachability. For the TLS handshake and the HTTP response, use `curl`.

```bash
telnet 192.168.1.5 3306   # Test whether the MySQL port is reachable.
telnet api.example.com 443  # Test TCP connectivity to the HTTPS port.
```

:::warning
Telnet sends data in plaintext. Use it here as a connectivity probe. For production traffic, use an encrypted protocol.
:::

### **curl**

`curl` tests the HTTP or HTTPS service at the application layer (layer 7). It's one of the tools I reach for first when testing an API.

```bash
curl -I https://example.com
# Send a HEAD request to check the status and response headers without a body.

curl -v https://example.com
# Show connection details, including the TLS handshake for HTTPS and HTTP headers.

curl -X POST https://api.example.com/endpoint \
  -H "Content-Type: application/json" \
  -d '{"key": "val"}'
# Send a JSON POST request to test an API.

curl -o /dev/null -s -w "%{http_code} %{time_total}s\n" https://example.com
# Print the HTTP status code and total time for a quick health check.
```

### **dig / nslookup**

`dig` and `nslookup` let you make DNS queries directly. When a DNS change hasn't shown up where you expect it, `dig @8.8.8.8` lets you compare your usual resolver's answer with Google Public DNS. Google is a recursive resolver and can still have a cached answer. Query an authoritative nameserver directly if you want to check what the domain's DNS is serving, then compare that with the answers from recursive resolvers.

```bash
dig example.com              # Look up the A record (IPv4).
dig example.com AAAA         # Look up the AAAA record (IPv6).
dig @8.8.8.8 example.com     # Query Google Public DNS instead of the local resolver.
dig +short example.com       # Show a short answer without the surrounding details.

nslookup example.com         # A similar tool with a simpler command here.
```

### **ss / netstat**

`ss` shows the state of local sockets and which ports are listening. It's a good first stop when a port is in use or you want to check whether a service came up.

```bash
ss -tulnp
# -t TCP, -u UDP, -l listening, -n numeric addresses and ports, -p process details

ss -tulnp | grep 8080
# Look for a listener on port 8080 when debugging "address already in use".

ss -tnp
# Inspect non-listening TCP sockets, including active outbound connections.
```

### **ip addr / ifconfig**

`ip addr` is where I start to check what address a device actually has. If I was expecting a DHCP lease and see `169.254.x.x`, I know to investigate how the device is getting its network configuration.

```bash
ip addr                      # Linux: list interfaces, addresses, prefixes, and state.
ip addr show eth0            # Show only the eth0 interface.
ifconfig                     # macOS / BSD: inspect interface configuration.
```

With those tools, troubleshooting becomes a series of checks instead of a round of hopeful reboots. Start with basic reachability (`ping`), check the TCP port (`telnet`), and see how the application responds (`curl`). Each result tells you something about a different part of the stack.

<br/>

## **References** {#reference}

- **[IP Address – AlgoMaster](https://algomaster.io/learn/system-design/ip-address)**
- **[Subnetting: How It Works and Why (YouTube)](https://www.youtube.com/watch?v=BKAwuBbMuvk)**
- **[IP Addresses and Subnetting – Practical Networking (YouTube)](https://www.youtube.com/watch?v=FDLMyYRkj3A)**
- **[IANA Number Resources](https://www.iana.org/numbers)**
- **[RFC 4632: CIDR](https://www.rfc-editor.org/rfc/rfc4632.html)**
- **[RFC 3021: Using /31 Prefixes on Point-to-Point Links](https://www.rfc-editor.org/rfc/rfc3021.html)**
- **[AWS: IPv4 Subnet Sizing](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html)**
- **[AWS: NAT Gateways](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)**
- **[RFC 3022: Traditional IP Network Address Translator](https://www.rfc-editor.org/rfc/rfc3022.html)**
- **[RFC 6598: Shared Address Space for Carrier-Grade NAT](https://www.rfc-editor.org/rfc/rfc6598.html)**
- **[RFC 5952: IPv6 Address Text Representation](https://www.rfc-editor.org/rfc/rfc5952.html)**
- **[RFC 8305: Happy Eyeballs Version 2](https://www.rfc-editor.org/rfc/rfc8305.html)**
- **[RFC 3927: IPv4 Link-Local Addresses](https://www.rfc-editor.org/rfc/rfc3927.html)**
- **[RFC 2644: Default Handling of Directed Broadcasts](https://www.rfc-editor.org/rfc/rfc2644.html)**
- **[Meta Engineering: More Details About the October 4 Outage](https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/)**
- **[Introduction to Google Public DNS](https://developers.google.com/speed/public-dns/docs/intro)**
