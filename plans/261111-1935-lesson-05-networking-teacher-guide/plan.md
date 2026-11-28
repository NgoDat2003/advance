---
title: "Lesson 05 Networking Teacher Guide, Summary & Dual-Mode Reverse Proxy Lab"
description: "Synchronized video-companion learning bundle for Course 1 Lesson 05 (Computer Network, 36 slides) matching Lesson 04 Codebase Structure: interactive 2-column HTML guide, cheat-sheet summary, and dual-mode Node.js 22 + Nginx Reverse Proxy / gw-routing lab."
status: completed
priority: P1
effort: 3.5h
branch: main
tags: [lesson-05, networking, teacher-guide, cidr, tcp-tls, dns, nginx, reverse-proxy, tdd]
blockedBy: []
blocks: []
created: 2026-11-11
---

# Lesson 05 — Computer Network (Video-Companion Bundle)

## 1. Outcome & Scope Boundary

Build the complete **Course 1 · Lesson 05 (Computer Network)** study bundle in the exact mold of Lesson 04 (`Codebase Structure`) so Đạt can watch the 36-slide video recording side-by-side, interact with protocol simulations, and complete the Slide 35 Homework (`Nginx Reversed Proxy :80 -> BE :3000` + `gw-routing`):

1. **Interactive HTML Teacher Guide**: `reports/advanced_backend/lesson_05_networking_teacher_guide.html`
   - 2-column sticky rail shell (`l5-theme`, `l5-done-1..6`, `IntersectionObserver`, copy buttons, note boxes `l5-warmup` / `l5-notes`, white `.slide-img` canvas so transparent PNG black connectors remain legible in Dark Mode).
   - 100% slide coverage (36/36 slides mapped in `#slideMap` and inline `.slide-ref` badges) across 6 stages:
     - **Stage 1 (Slides 3–13):** History, Intranet/Extranet/Internet, OSI 7 Layers vs TCP/IP, 5-tuple Socket identity, Encapsulation & MTU 1500B trade-offs + **Widget 1 (OSI Encapsulation & MTU/MSS Segment Splitter)**.
     - **Stage 2 (Slides 14–17):** IPv4 exhaustion, Public vs Private IP (RFC 1918) & NAT Overload (PAT), IP Classes A–E limitations, CIDR $2^{32-\text{prefix}} - 2$ + **Widget 2 (32-bit Binary CIDR Subnet Calculator)**.
     - **Stage 3 (Slides 18–20, 31):** TCP vs UDP, TCP 3-Way Handshake (`SYN`, `SYN-ACK`, `ACK`), TLS/SSL Handshake (Asymmetric key exchange -> Symmetric Session Key, TLS 1.2 2-RTT on Slide 19 vs TLS 1.3 1-RTT) + **Widget 3 (RTT Handshake Timeline: UDP vs TCP vs HTTPS TLS 1.2/1.3)**.
     - **Stage 4 (Slides 21–24):** Network Services (DHCP, DNS, Firewall, Proxy, FTP), Enterprise Network Topology, Home Modem "6-in-1" anatomy.
     - **Stage 5 (Slides 25–32):** End-to-end "What happens when you type a URL in a browser?" (URL parsing -> DNS 4-tier Recursive/Iterative lookup & `hosts` override -> Kernel Routing Table `route -n` -> Protocol Stack -> Internet Router hops -> TCP/TLS -> HTTP).
     - **Stage 6 (Slides 33–36):** Read More (Sliding Window, Flow/Congestion Control, Batching, IPv6), Homework Slide 35 (`Nginx :80 -> BE :3000` + `gw-routing`), Real-world bridge to `omnipos-finledger-hub` (`127.0.0.1` loopback bind, `trust proxy`, `X-Forwarded-For`, graceful TCP FIN shutdown) + **Widget 4 (DNS/Hosts + Nginx Reverse Proxy & `gw-routing` Simulator)**.
   - 24 stage quiz questions (6 × 4) + 10 collapsible backend interview questions + 1-page Cheat Sheet + 36-slide navigation chips.

2. **Markdown Cheat Sheet**: `summaries/05-networking.md`
   - High-density revision sheet covering all 36 slides, tables, formulas, `omnipos-finledger-hub` architectural inspection, and quick CLI debugging reference (`curl -v`, `nslookup`, `route print` / `ip route`, `netstat`).

3. **Dual-Mode Hands-on Lab (Walkthrough -> Hands-on `TODO(Đạt)` with Tier-0 Scaffolding)**: `labs/lesson-05-networking/`
   - Zero npm dependencies, runs directly on Node.js 22 (`--experimental-strip-types`), plus real `nginx:1.27-alpine` Docker Compose option (`127.0.0.1:8080:80`).
   - `[Làm mẫu]` `cidr-and-dns.demo.ts`: Runnable walkthrough of Slide 17 CIDR & Slide 27/28 DNS + OS network interfaces.
   - `[AI Code Luôn]` `be-server.ts` (`:3000` Core BE + `:3001` Orders BE echoing received path & forwarding headers) and `gateway-server.ts` (Node L7 Reverse Proxy `:8080` wiring student's router).
   - `[TODO(Đạt) Bước 1/3]` `subnet-calc.ts` (~15 lines): `parseCidr(cidr)` computing `networkId`, `subnetMask`, `firstHost`, `lastHost`, `broadcastAddress`, `usableHosts` using unsigned 32-bit bitwise ops (`>>> 0`).
   - `[TODO(Đạt) Bước 2/3]` `gw-router.ts` (~18 lines): `resolveGatewayTarget(input)` implementing boundary-safe `gw-routing` (`/api/orders` -> `:3001`, default -> `:3000`) + Reverse Proxy headers (`X-Real-IP`, `X-Forwarded-For` append, `X-Forwarded-Proto`).
   - `[TODO(Đạt) Bước 3/3]` `nginx/nginx.conf` (~15 lines) + `[Làm mẫu]` `docker-compose.yml`: Real Nginx configuration listening on `:80` (`127.0.0.1:8080:80` on host) routing `/api/orders/` -> `be:3001` and `/` -> `be:3000`.
   - `check-lab.ts`: 5-gate automated verifier (`PASS` / `TODO` / `FAIL`, ephemeral ports `0` on `127.0.0.1`, `--strict` flag for full solution verification).

4. **Curriculum Index Sync**:
   - Update `TONG_QUAN_KHOA_HOC_ADVANCED_BACKEND.md` (Row 05) and `README.md` (Advanced Backend labs & reports list).

## 2. Red-Team Findings & Mitigations (Pre-Implementation Gate)

- **RT-01 (Signed 32-bit Bitwise Overflow in JS):** `192.168.1.0` has MSB `1`, making signed bitwise ops negative; `1 << 32` wraps to `1`.
  - *Mitigation:* Helper `ipToUint32` / `uint32ToIp` provided in `subnet-calc.ts` explicitly documents `>>> 0`; host count uses `2 ** (32 - prefix) - 2` for validated prefixes `8..30`.
- **RT-02 (Prefix Collision in `gw-routing`):** Naive `startsWith('/api/orders')` erroneously routes `/api/orders-v2` or `/api/orders_hack` to `:3001`.
  - *Mitigation:* Enforce segment boundary matching (`pathname === '/api/orders' || pathname.startsWith('/api/orders/')`) in Tier-0 hints and test `/api/orders-legacy` in `check-lab.ts`!
- **RT-03 (Transparent Slide PNGs on Dark Theme):** `page_13_img_01.png`, `page_15_img_01.png`, and `page_23_img_01.png` use black connector lines on transparent backgrounds.
  - *Mitigation:* Enforce `.slide-img { background: #ffffff; }` across both Light and Dark themes.
- **RT-04 (Windows Port `:80` Privilege & Host Exposure):** Binding `0.0.0.0:80` fails without Admin on Windows and exposes ports on LAN Wi-Fi.
  - *Mitigation:* `docker-compose.yml` binds strictly `127.0.0.1:8080:80` while Nginx inside container uses `listen 80;` (matching Slide 35); `be` runs inside the same Compose network (`be:3000`, `be:3001`) so Docker Desktop / Linux routing never breaks; `check-lab.ts` binds `127.0.0.1` with port `0`.
- **RT-05 (Preserving Student `TODO(Đạt)` Role Boundary):** `AGENTS.md` forbids pre-filling `TODO(Đạt)` blocks.
  - *Mitigation:* Verify `check-lab.ts` against a temporary reference implementation during TDD verification (confirming 5/5 `PASS` + negative cases `FAIL`), then ensure the workspace files ship in clean `TODO_STEP_1..3` state (`2 PASS / 3 TODO / 0 FAIL`, exit code `0`).

## 3. Execution Phases & Mechanical Verification

| Phase | Deliverable | Mechanical Gate |
| :---: | :--- | :--- |
| **01** | `labs/lesson-05-networking/` (`package.json`, `README.md`, `cidr-and-dns.demo.ts`, `be-server.ts`, `gateway-server.ts`, `subnet-calc.ts`, `gw-router.ts`, `nginx/nginx.conf`, `docker-compose.yml`, `check-lab.ts`) | 1) Starter state: `npm --prefix labs/lesson-05-networking test` -> `0 FAIL` (Walkthrough gates PASS, 3 student gates TODO).<br>2) Reference solution test: `check-lab.ts --strict` -> `5/5 PASS` (incl. real HTTP proxy roundtrip & negative assertions).<br>3) Walkthrough demo runs cleanly on Node 22. |
| **02** | `summaries/05-networking.md` | All 36 slides covered, formulas & `omnipos-finledger-hub` bridge verified against actual files (`docker-compose.yaml`, `apps/api/src/main.ts`). |
| **03** | `reports/advanced_backend/lesson_05_networking_teacher_guide.html` | HTML/JS syntax check (`new Function` on inline `<script>`), all `<img>` relative paths exist on disk, all 36 slides present in `#slideMap`, 6×4=24 quiz items + 10 exam items + 4 widgets verified. |
| **04** | `TONG_QUAN_KHOA_HOC_ADVANCED_BACKEND.md` & `README.md` + Independent `code-reviewer` subagent pass | Subagent `code-reviewer` reports `0 Critical / 0 Important` findings; all verification checks re-run GREEN. |
