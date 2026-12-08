---
title: The Seven Layers of the OSI Model, Illustrated
sidebar_label: "OSI Model"
description: A visual walkthrough of the OSI model, what each layer does, how encapsulation works, and what happens on the way from a client to a server. It also compares OSI with the TCP/IP model.
last_update:
  date: 2026-03-24
keywords:
  [
    "Networks",
    "OSI",
    "OSI Model",
    "TCP/IP",
    "Physical Layer",
    "Data Link Layer",
    "Network Layer",
    "Transport Layer",
    "Session Layer",
    "Presentation Layer",
    "Application Layer",
    "MAC",
    "IP",
    "TCP",
    "UDP",
    "Networking",
    "Protocols",
    "Encapsulation",
    "Routing",
  ]
tags: [Networks]
---

## **Introduction** {#前言}

Imagine a company in the late 1970s that buys an IBM mainframe and a DEC VAX minicomputer. Both machines work. The cables are plugged in. The machines still can't talk to each other. IBM had SNA, DEC had DECnet, and Xerox had XNS. Each vendor spoke its own language, so buying a machine from one vendor often meant it could only talk to other machines from that vendor.

These closed ecosystems made it expensive to build networks with equipment from different vendors and slowed the spread of computer networking. In 1984, the International Organization for Standardization (ISO) published the **Open Systems Interconnection Reference Model (OSI)** to give vendors a common framework.

OSI is a conceptual model. It describes what a network needs to do and leaves the implementation up to individual protocols. It splits the communication problem into seven layers, each responsible for one part of the job and each with a defined interface to its neighbors. That divide-and-conquer approach gave us a common way to talk about network protocols.

So what are those seven jobs, and how do the layers fit together to get data from one side of the world to the other?

:::tip Why call it a reference model?
The public internet runs on the TCP/IP protocol suite. OSI gives us a **shared vocabulary** for thinking about networks. When an engineer says, “This looks like a Layer 3 problem,” everyone knows to start looking at IP addressing and routing.
:::

<br/>

## **The Seven OSI Layers at a Glance** {#osi-七層架構總覽}

Here's the whole stack before we look at each layer.

![The seven layers of the OSI reference model](@site/docs/20-Networks/assets/osi-seven-layers-overview.svg#en)

You can read the model in two directions.

**Top to bottom (encapsulation).** As data travels down from the application, protocols wrap it in their own headers or trailers, like putting one envelope inside another.

**Bottom to top (decapsulation).** At the receiving end, each layer reads and removes the information its counterpart added, then passes the contents up until the application gets the original data.

:::tip Mnemonics for the seven OSI layers
From **top to bottom (L7 → L1)**, one common mnemonic is **“All People Seem To Need Data Processing.”**

**A**pplication → **P**resentation → **S**ession → **T**ransport → **N**etwork → **D**ata Link → **P**hysical

From **bottom to top (L1 → L7)**, try **“Please Do Not Throw Sausage Pizza Away.”**

**P**hysical → **D**ata Link → **N**etwork → **T**ransport → **S**ession → **P**resentation → **A**pplication
:::

<br/>

## **What Each Layer Does** {#深入解析各層職責}

### **L1 · Physical Layer** {#l1實體層-physical-layer}

The physical layer sits at the bottom of the stack. Its job is to **send raw bits (0s and 1s) over a physical medium**. It moves bits from point A to point B without knowing what any of them mean.

How the bits get there is the main question at L1. Three common transmission media use different kinds of signals and suit different situations.

![Three common physical-layer transmission media](@site/docs/20-Networks/assets/osi-l1-physical-media.svg#en)

A classic Layer 1 device is the **hub**. When a hub receives a signal, it repeats it out the other ports. It has no idea which device the signal is meant for. Repeating everything this way wastes capacity, which is one reason Ethernet switches replaced hubs.

### **L2 · Data Link Layer** {#l2資料連結層-data-link-layer}

L1 tells us how to send bits across a link. But say there are dozens of devices connected to the same switch on a local area network (LAN). Which one should receive the data? Sending everything to everyone would get messy fast. **The data link layer lets devices send data to one another on the local network.**

At L2, data is wrapped in a **frame**. An Ethernet frame header contains the source and destination **MAC addresses** (Media Access Control addresses). A network interface card (NIC) often comes with a globally assigned address, but the address in use can also be locally set or randomized. Switches use these addresses to decide where to send frames.

An Ethernet MAC address is **48 bits**, usually written as six pairs of hexadecimal digits.

![An Ethernet MAC address with a 24-bit IEEE prefix](@site/docs/20-Networks/assets/osi-l2-mac-address-structure.svg#en)

The diagram shows a common IEEE allocation with a 24-bit **OUI (Organizationally Unique Identifier)**. IEEE assigns the prefix, then the organization manages the remaining 24 bits and assigns a unique value within that block. Other IEEE allocation sizes use different prefix lengths. The entire 48-bit space has about 281 trillion possible values.

How does a switch use those addresses? Its **MAC address table** tracks which addresses it has seen on which ports. When a frame arrives, the switch learns its source MAC address on the incoming port. It then looks up the destination MAC address. If it knows the destination, it forwards the frame on the corresponding port. If the destination is an unknown unicast address, the switch floods the frame out the other ports in that VLAN. A reply lets the switch learn the other device's address from the reply's source field.

### **L3 · Network Layer** {#l3網路層-network-layer}

Imagine trying to reach any device in the world using only its MAC address. Routers would have no way to group addresses by destination network, so they'd need to track individual devices or flood traffic on a global scale. **L3 takes on the bigger job of getting data across networks.**

At L3, data is wrapped in a **packet** and addressed using **IP addresses**. The key difference between a MAC address and an IP address is how the addresses are structured.

![Flat MAC addresses compared with hierarchical IP addresses](@site/docs/20-Networks/assets/osi-l3-ip-vs-mac.svg#en)

MAC addresses are **flat**. Think of a Taiwanese ID number like “A123456789.” It won't tell you whether the person is currently in Taipei or Kaohsiung. IP addresses are **hierarchical**, more like a mailing address with a country, city, and street number. Routers use the network prefix, a specified number of leading bits, to decide which way to send a packet.

That hierarchy makes **route summarization** possible. Take National Taiwan University (NTU) and the example prefix `140.112.0.0/16`, which covers `140.112.0.0` through `140.112.255.255`. Suppose a packet leaves the US and crosses the Pacific on an undersea cable. Routers along the way have no need to know which campus building houses the destination. They can use a route for the whole prefix to send it in the right direction. One route can stand in for many smaller networks or individual destinations, which keeps internet routing tables manageable.

Where do the routes come from? Routers use **dynamic routing protocols** to exchange reachability information. BGP does this between autonomous systems, while OSPF distributes routing information within one. In our example, an edge router can advertise that `140.112.0.0/16` is reachable through it. Other routers apply their own policies and select routes. When the routing information settles after a change, the network has **converged**.

There's one more gap to bridge. If a router discovers that the destination IPv4 address is on a directly connected Ethernet network, it still needs the destination MAC address to build the frame. If it has no cached mapping, it broadcasts an **ARP (Address Resolution Protocol)** request on that local network. “Who has `140.112.1.5`? Tell me your MAC address.” The destination replies, and the router can send the frame.

:::info What else happens at L3?
- **Fragmentation and reassembly.** If a packet is bigger than the link's maximum transmission unit (MTU), an IPv4 router can fragment it unless the Don't Fragment flag is set. IPv6 routers report the problem to the sender instead. In IPv6, only the sender can fragment a packet. The destination reassembles the fragments.
- **Error reporting and diagnostics.** ICMP reports errors such as “destination unreachable.” Its Echo Request and Echo Reply messages are also what `ping` uses.
:::

### **L4 · Transport Layer** {#l4傳輸層-transport-layer}

With MAC and IP addresses, data can get to the right **host**. But that host might be running a browser, an email client, Slack, and a game at the same time. Once the data gets there, **which process should get it?** That's where L4 comes in.

TCP and UDP use 16-bit **port numbers**, from 0 to 65535, to identify endpoints on a host. Clients know the defaults for common server services, such as HTTP on 80, HTTPS on 443, and SSH on 22. The IANA ranges are 0–1023 for well-known ports, 1024–49151 for registered ports, and 49152–65535 for dynamic or private ports. A client usually gets an **ephemeral port** from the operating system, which can choose a different range. A TCP connection is identified by both IP addresses and both ports, so the server can distinguish multiple connections from the same client. Browser tabs can share a connection. The transport layer gets us from **process to process**.

L4 also gives us two very different approaches to delivery, **TCP** and **UDP**.

![TCP acknowledgments and retransmission compared with UDP best-effort delivery](@site/docs/20-Networks/assets/osi-l4-tcp-vs-udp.svg#en)

| **Property** | **TCP (Transmission Control Protocol)** | **UDP (User Datagram Protocol)** |
| --- | --- | --- |
| **Connection setup** | Connection-oriented, using a three-way handshake | Connectionless, with no handshake |
| **Delivery** | A reliable, in-order byte stream | Datagrams can be lost, duplicated, or reordered |
| **Mechanisms** | Acknowledgments (ACKs), retransmissions, and flow control | Best effort, with no built-in acknowledgments or retransmissions |
| **Overhead** | Connection setup and recovery can add latency | Smaller header and no transport handshake |
| **Data unit** | Segment | Datagram |
| **Header size** | 20–60 bytes | 8 bytes |
| **Common uses** | HTTP/1.1 and HTTP/2, FTP, SMTP | Live audio and video, VoIP, online games, many DNS queries |

:::info Why do some live media apps use UDP?
During a video call, losing a few packets might make the picture break up for a moment. Waiting for those packets to be retransmitted can make the conversation feel laggy. When that trade-off makes sense, an application can use UDP and decide for itself whether late data is still useful. On-demand video is often delivered over HTTP, and HTTP/3 uses QUIC over UDP, with reliability provided by QUIC.
:::

### **L5 · Session Layer** {#l5會話層-session-layer}

Once L4 can carry data between endpoints, L5 asks a higher-level question. **How do we start a conversation, keep track of it, and close it cleanly?** Delivery is one job. Managing the conversation is another.

The session layer handles **session management**, which opens and closes logical sessions between applications, and **dialogue control**, which coordinates which side can send at a given point in the exchange.

The third job may be the most useful in practice: **synchronization and checkpointing**. During a large transfer, a protocol can insert checkpoints at regular intervals to mark how much data has been saved.

![Resuming a transfer from the last saved checkpoint](@site/docs/20-Networks/assets/osi-l5-checkpointing.svg#en)

In the diagram, the connection drops 60% of the way through. The transfer can pick up from the last checkpoint at 50% instead of starting over. Resumable downloads are a familiar example of the same idea. With HTTP, for instance, a downloader can request a byte range at the application layer.

:::note Where L5, L6, and L7 fit in TCP/IP
The **TCP/IP model** groups the jobs of OSI's session, presentation, and application layers under one application layer. In day-to-day development, application frameworks and protocol libraries already handle these jobs, so we rarely talk about the three layers separately.
:::

### **L6 · Presentation Layer** {#l6表達層-presentation-layer}

L4 moves the data and L5 manages the conversation. L6 makes sure both sides can make sense of what they receive. **Think of it as the network's translator.** It prepares data before transmission and converts it back into a form the receiving application can read.

There are three kinds of work to consider.

![Presentation-layer pipeline for encoding, compression, and encryption](@site/docs/20-Networks/assets/osi-l6-data-pipeline.svg#en)

First comes **translation**. Earlier computer systems used different encodings, such as EBCDIC and ASCII. Translating between them meant the sender's “A” could still be an “A” on the other end. Today, agreeing on a format like UTF-8 often solves the same problem.

Then there's **compression**, which reduces the number of bits needed for transmission. H.264 for video, JPEG for images, and MP3 for audio are familiar examples.

Finally, **encryption** turns plaintext into ciphertext so that someone who intercepts the packets in transit can't read the contents. TLS is a familiar way to picture this job, though real protocols don't always line up neatly with individual OSI layers. In the diagram, the receiver works in reverse. It decrypts, decompresses, then interprets the encoding before passing the data up.

### **L7 · Application Layer** {#l7應用層-application-layer}

L7 is the closest layer to the user, which also makes it easy to mix up with the application itself. Chrome and LINE are applications. **The application layer provides the standard network services those programs use.** The lower layers take care of getting data onto the wire.

![Application-layer protocols provide network services to apps](@site/docs/20-Networks/assets/osi-l7-application-role.svg#en)

These **application protocols** give different programs a shared language for exchanging information.

| **Protocol** | **What it's used for** |
| --- | --- |
| HTTP / HTTPS | Transferring hypertext and other web resources |
| DNS | Resolving domain names, for example to IP addresses |
| SMTP / POP3 / IMAP | Sending and receiving email |
| FTP / SFTP | Transferring files |
| SSH | Secure remote access and administration |
| DHCP | Dynamically assigning IP addresses |
| WebSocket | Two-way communication for things like chats and live notifications |

<br/>

## **Encapsulation and Decapsulation** {#封裝與解封裝機制-encapsulation--decapsulation}

Now that we've seen what each layer does, **encapsulation** is what ties the layers together.

As data moves from the application layer (L7) down to the physical layer (L1), each protocol wraps what it gets from above with its own header and, in some cases, a trailer. The result is that layer's **protocol data unit (PDU)**.

![Encapsulation from application data to bits on the link](@site/docs/20-Networks/assets/osi-encapsulation.svg#en)

Think of Russian nesting dolls. **L7–L5** prepare the data. **L4** adds a TCP header with fields such as the ports and sequence number to make a segment. **L3** adds an IP header to make a packet. **L2** adds an Ethernet header with the MAC addresses and a trailer with the frame check sequence (FCS) to make a frame. **L1** transmits the bits as electrical signals, light pulses, or radio waves.

The receiver reverses the process, which is called **decapsulation**. L1 recovers the bits. L2 checks the Ethernet frame and unwraps the packet. L3 processes the IP header and passes the payload to the transport layer. L4 uses the port and other connection information to deliver the data to the right process. The higher layers interpret the data for the application.

:::note What changes at each hop?
As a packet crosses routers, some fields change and others stay the same. Here's what happens with ordinary IPv4 forwarding over Ethernet, with no NAT.

| **Field** | **Changes at a routed hop?** | **Why** |
| --- | --- | --- |
| Source and destination MAC (L2) | Yes, on each routed Ethernet link | The new frame addresses the sender and next hop on that link |
| Source and destination IP (L3) | No | They identify the original source and final destination |
| Source and destination port (L4) | No | They identify the transport endpoints |
| TTL (Time to Live) | Decreases, normally by one | This keeps packets from looping indefinitely |
| IPv4 header checksum | Updated | The IPv4 header changed when the router decremented TTL |

A router removes the old link-layer frame, looks up the next hop, and updates the IPv4 header. It then puts the packet in a new frame for the outgoing link and sends it on its way. An Ethernet switch forwarding within a link leaves the source and destination MAC addresses as they are.
:::

<br/>

## **From Client to Server** {#資料的完整旅程從-client-到-server}

Let's put the layers and encapsulation together by following an HTTPS request from a browser to a remote server. This example uses TCP, IPv4, and Ethernet, with no NAT.

### **Encapsulation · The Client Prepares the Data** {#封裝階段client-準備資料}

You type a URL into your browser and hit Enter. Here's what happens behind the scenes.

- At L7, HTTP formats the request.
- The upper layers handle representation and encryption, and establish or reuse the relevant session.
- At L4, TCP adds a header with a source port assigned by the OS and a destination port, usually 443 for HTTPS.
- At L3, IP adds the client and server IP addresses to make a packet.

The client knows the server's IP address, but the server is on a different network. The first hop is the **default gateway**. If the client doesn't have a cached MAC address for that gateway, it uses **ARP** to ask for it on the local network. L2 can then put the packet in a frame with the client MAC as the source and the gateway MAC as the destination. L1 sends the frame as signals on the link.

:::note How does an ARP broadcast work?
An ARP Request is carried in an Ethernet frame. The source MAC address belongs to the sender, and the destination is `FF:FF:FF:FF:FF:FF`, the Ethernet broadcast address. Devices in the broadcast domain can read the ARP payload and check whether the request is asking for their IPv4 address. The gateway replies directly with a **unicast ARP Reply**. The client saves the IP-to-MAC mapping in its **ARP cache** and can reuse it while the entry is valid.

An ARP broadcast stays inside its local broadcast domain. The client can find the gateway's MAC address, but it can't ask the remote server for its MAC address this way. Each router needs an address for its own next hop on an Ethernet link. It sends an ARP request only if it needs to resolve that address.
:::

```mermaid
sequenceDiagram
    participant CL as Client (L7–L4)
    participant CS as Switch (L2)
    participant GW as Gateway (L3)

    CL->>CL: L4 adds source/destination ports → segment
    CL->>CL: L3 adds client/server IPs → packet
    CL->>CS: ARP broadcast asking who has the gateway IP
    CS->>GW: Switch floods the ARP request
    GW-->>CS: ARP reply with gateway MAC
    CS-->>CL: Switch forwards the ARP reply
    CL->>CL: L2 adds client/gateway MACs → frame
    CL->>CS: Frame as physical signals
    CS->>GW: Switch forwards frame by destination MAC
```

<br/>

### **Hop by Hop · The Packet Crosses the Internet** {#躍點傳遞階段封包穿越互聯網}

The gateway's network interface recovers the bits and reconstructs the frame. The gateway removes the frame, reads the destination IP address, and looks up the **next hop**. It decrements the IPv4 TTL and updates the header checksum. On an Ethernet link, it gets the next hop's MAC address from its cache or through ARP, wraps the packet in a new frame, and sends it out. The process repeats until the packet reaches the router on the server's network.

The **source and destination IP addresses** stay the same in this example. They identify the endpoints for the whole trip. The **source and destination MAC addresses** belong to the current Ethernet hop, so the next frame gets a new pair.

```mermaid
sequenceDiagram
    participant GW as Client Gateway
    participant R1 as Router 1
    participant R2 as Router 2
    participant SG as Server Gateway

    Note over GW: Remove frame, route by IP, update TTL and checksum
    GW->>R1: New frame (MACs GW → R1)
    Note over R1: Remove frame, route by IP, update TTL and checksum
    R1->>R2: New frame (MACs R1 → R2)
    Note over R2: Remove frame, route by IP, update TTL and checksum
    R2->>SG: New frame (MACs R2 → SG)
    Note over GW,SG: IP addresses stay the same, MACs change at routed Ethernet hops
```

<br/>

### **Decapsulation · The Server Receives the Data** {#解封裝階段server-接收資料}

The last gateway sees that the destination IP address is on its local network. It finds the server's MAC address, using ARP if needed, and builds the frame. The switch forwards it to the server's network interface.

Now the layers unwrap the data. L2 checks the Ethernet frame and extracts the packet. L3 processes the IP header and extracts the TCP segment. L4 identifies the connection and delivers the bytes to the receiving process. Above that, TLS decrypts the data and the application parses the HTTP request and handles it.

```mermaid
sequenceDiagram
    participant SG as Server Gateway (L3)
    participant SS as Switch (L2)
    participant SV as Server

    SG->>SG: Resolve server MAC if needed and build frame
    SG->>SS: Frame (MACs SG → server)
    SS->>SV: Switch forwards frame by destination MAC
    Note over SV: L2 checks the frame and extracts the packet
    Note over SV: L3 processes IP and extracts the segment
    Note over SV: L4 identifies the connection and delivers the bytes
    Note over SV: TLS decrypts, then the application parses and responds
```

<br/>

## **OSI vs. TCP/IP** {#osi-vs-tcpip-模型比較}

By the time the OSI model appeared, TCP/IP had already grown out of real networking work on DARPA's ARPANET and was in use. OSI came out of a standards effort. TCP/IP evolved as people worked through problems on functioning networks, and it ended up with fewer layers.

The **four-layer TCP/IP model** groups the physical link and MAC addressing under the **network access layer**, which roughly corresponds to OSI L1 and L2. The **internet layer** handles IP addressing and routing (L3), and the **transport layer** provides protocols such as TCP and UDP (L4). At the top, the **application layer** covers the jobs OSI gives to L5 through L7, including session management, data formats, and encryption. Some teaching models split the physical and data link layers out separately, giving five layers.

![How the seven OSI layers map to the four TCP/IP layers](@site/docs/20-Networks/assets/osi-vs-tcpip.svg#en)

The two models draw the boundaries differently. OSI breaks the upper and lower parts of the stack into finer pieces. TCP/IP keeps those parts grouped together, closer to how internet protocols are used in practice.

TCP/IP had a head start. By the time the OSI standards appeared, routers, operating systems, and networking software already depended on TCP/IP. Replacing the world's existing network infrastructure would have been prohibitively expensive. What tipped the balance was TCP/IP's head start and the momentum behind it, a lesson that comes up again and again in the history of protocols.

OSI still comes up whenever someone calls an issue “a Layer 3 problem,” a firewall groups rules by layer, or an interviewer asks, “Which layer is TCP?” TCP/IP runs the internet, and OSI gives us a language for talking about what's happening on it.

<br/>

## **References** {#reference}

- **[OSI Model - Algomaster System Design](https://algomaster.io/learn/system-design/osi)**
- **[The Seven-Layer OSI Model and How Data Travels on the Internet (in Chinese)](https://www.youtube.com/watch?v=2NElqvIh53g)**
- **[What is OSI Model?](https://www.youtube.com/watch?v=Ilk7UXzV_Qc)**
- **[What is OSI Model | Real World Examples](https://www.youtube.com/watch?v=0y6FtKsg6J4)**
