---
name: project-lesson-guide-lineage
description: Đạt's course numbering (K1/K2/K3 vs vendor "Khóa" folders), the lesson-guide build lineage (L07 → L06 → K2L04), and where the machine-specific traps for timing labs are recorded.
metadata:
  type: project
---

Đạt numbers courses K1 = Advanced Backend, K2 = System Design (vendor folder "Khóa 3 … Roninhub"), K3 = Kafka. Teacher guides are built by copying the previous guide's plan dir model (runner, manifest, verifier, chips, red-team table): L07 → L06 Redis (`plans/261031-1651-lesson-06-redis-teacher-guide/`) → K2 Bài 04 Caching (`plans/261102-1332-k2-lesson-04-caching-teacher-guide/`, 2026-11-02).

**Why:** every new lesson consult starts by asking "same as before"; knowing the lineage and numbering avoids re-deriving it from handoffs.

**How to apply:** when advising on a new lesson build, read the newest plan dir's `plan.md` + `controller-facts-addendum.md` first. Machine traps recorded there and still relevant on 2026-11-02: Docker VM clock runs ~8 % fast with backward steps (breaks wall-clock labs, redis-benchmark can print negative rates); L06 `check.sh` C14 filters container names by substring `advance-be-redis-`, so sibling lessons must use a different prefix (K2L04 uses `advance-be-k2l04-*` on 127.0.0.1:6381); port 6380 is reserved for the OmniPOS hub. Verified Redis 7.2.3 compiled defaults (config.c): `hash-max-listpack-entries 512` (not the redis.conf sample's 128), `maxclients 10000`, `hll-sparse-max-bytes 3000`; Pub/Sub per-channel subscribers are a linked list in 7.2.3 (`UNSUBSCRIBE` is O(N)).
