---
handoff-version: 1
generated: 2026-11-10T10:20:00Z
generator: ak:handoff@2.0.0
focus: "handoff lại đi"
workspace: D:/study/advance-be
branch: main
head: b21919e
---

# HANDOFF: Bài 06 Redis đã học xong (xem video, luyện lab, làm bài tập về nhà, phỏng vấn thử). Tiếp theo là Khóa 3 Bài 04 Caching

## Mission and current status
Focus: "handoff lại đi"

Mục tiêu: Đạt học xong Bài 06 Redis (`Tài Liệu/advanced_backend/6. Redis.md`) và nhớ chắc kiến thức qua lab và bài tập. Mục tiêu này đã đạt.

Done:
- Xem hết video Bài 06 (tới slide 3.2.5 Best Practices). Trong lúc xem đã hỏi đáp các mục: 2.3 Expired Deletion, ZSET, Hash, `UNLINK` vs `DEL`, hash slot, gossip, smart client (`MOVED`), hash tag `{}`, `CROSSSLOT`, khóa phân tán `SET NX PX`.
- Luyện lab trên `advance-be-redis` (`127.0.0.1:6379`):
  - Bài 1: List làm hàng đợi bằng `BLMOVE`. Đạt nhầm LEFT là đầu hàng, đã sửa: hàng đợi `LPUSH` thì LEFT là cuối hàng, RIGHT là đầu hàng. Muốn đẩy đơn kẹt lên đầu hàng thì dùng `RIGHT RIGHT`.
  - Bài 2: ZSET bán chạy bằng `ZINCRBY` (cộng dồn) và `ZUNION` 7 ngày với tag `{s1}`. Đã sửa ngộ nhận "dùng LRU để giữ 7 ngày": LRU xóa nguyên key, không xóa từng member.
  - Bài 3: Delay task với 2 worker. Đạt tự rút ra pattern claim: `ZREM` trước, nhận 1 thì mới xử lý.
  - Bài 4: Khóa phân tán theo slide 43 bằng ví dụ "cái móc treo thẻ", rồi gỡ khóa bằng Lua so token.
- Bài tập về nhà slide 43: Đạt viết thân hàm `book()` trong `labs/lesson-06-redis/my-solution.mjs` (ở Nấc 2, khung điền khuyết). Chạy `hw-check.sh` qua đủ 5/5 tiêu chí `H1`–`H5`.
- Phỏng vấn thử 10 câu ở Level 3, được **66/100**. Điểm từng câu: 6, 6, 8, 6, 8, 7, 8, 7, 6, 4.

Remaining:
- Ôn lại 3 điểm yếu lộ ra trong phỏng vấn (xem Exact next actions).
- Khóa 3 Bài 04 Caching: có token bucket, đã dời khỏi Bài 06 vì không nằm trong slide Bài 06. Đạt cần **xem video trước**.
- Tùy chọn: lab fencing token (`lua/lock-acquire-fenced.lua`, `lua/fenced-write.lua`) và lab cluster chặng 7.

Urgency: bình thường.

## Scope and guardrails
Workspace: `D:/study/advance-be` (nhánh `main`. Không tạo branch, worktree, push hay PR trừ khi Đạt yêu cầu).

In scope: kèm học Redis và bài tiếp theo theo `## Live Coding Pair-Teacher Protocol` trong `CLAUDE.md`.

Out of scope: các file untracked không thuộc phiên này (`.mcp.json`, `tools/`, `plans/reports/truecourse-*`, `plans/reports/research-261110-*`, `plans/handoffs/truecourse-qa-ba-setup-*`, `plans/261031-1651-lesson-06-redis-teacher-guide/.claude/`), và thay đổi trên `.gitignore`. Không đụng vào các file này.

Constraints (Đạt yêu cầu trong phiên, đã lưu vào memory):
- **Xem video trước, hỏi khi cần.** Lúc Đạt đang xem video thì chỉ nắm vị trí và trả lời đúng câu được hỏi. Không giảng trước, không tự ra câu hỏi kiểm tra.
- **Luyện tập thì đi từ khái niệm trước, lệnh sau.** Thứ tự: slide nói gì, rồi ví dụ đời thường, rồi câu hỏi không cần lệnh, cuối cùng mới đến 1 lệnh mới kèm giải nghĩa. Đạt từng bị "lú" khi gặp `ZRANGE`/`ZREM` đến cùng lúc với race condition.
- Mỗi lượt chỉ giao 1 bước nhỏ. Dùng bảng trạng thái, tránh văn xuôi dài.
- Đạt "mất code cơ bắp": với khối `TODO(Đạt)`, nên vào thẳng Nấc 2 (khung 70/30) nếu Đạt báo không biết viết.

Safety boundaries: repo public, không commit secret. Không dùng cổng 6380 (OmniPOS Hub). Không ghi ra thư mục global.

## Current state
Branch: `main`
HEAD: `b21919eb3791d11fb28cbc17a9c1b03aef3165a9`
Working tree: dirty
Changed files:
- `.gitignore` (đã sửa từ trước phiên này, không phải của phiên này)

Untracked files (do phiên này tạo):
- `labs/lesson-06-redis/my-solution.mjs`: bài làm của Đạt. **Còn 1 lỗi gõ ở dòng 47**: `` `A34_S012C} ${token}` `` thừa dấu `}`. Đã báo cho Đạt nhưng Đạt chưa sửa.

Untracked files (không thuộc phiên này, để nguyên): `.mcp.json`, `tools/`, `plans/261031-1651-lesson-06-redis-teacher-guide/.claude/`, `plans/handoffs/truecourse-qa-ba-setup-20261110-1042.md`, `plans/reports/brainstorm-261110-truecourse-local-setup.md`, `plans/reports/research-261109-qa-code-to-ba-reverse-spec-repos.md`, `plans/reports/research-261110-*`, `plans/reports/truecourse-pack/`.

Intentional local modifications: yes. Chưa commit `my-solution.mjs`, vì Đạt chưa yêu cầu commit.

Trạng thái máy:
- Container `advance-be-redis` (`127.0.0.1:6379`, Redis 7.2.3) đang chạy.
- Container `advance-be-redis-cluster` đã được bật để tính slot rồi tắt lại.
- Teacher mode: Level 2 (`state.local.json`, git-clean), Nấc 0.

## Decisions and rationale
- **Dời token bucket sang Khóa 3 Bài 04.** Lý do: slide Bài 06 không có phần này, nó nằm ở `Khóa 3 .../04. Caching.md` Trang 16, và quy tắc là học video trước. Đã bỏ phương án dạy luôn trong buổi luyện Bài 06.
- **Dùng ví dụ "cái móc treo thẻ" và "tấm bảng dán giấy hẹn giờ" thay vì đi thẳng vào lệnh.** Lý do: Đạt phản hồi bị lú khi gặp nhiều lệnh mới cùng lúc. Đã bỏ cách vừa hỏi vừa gõ nhiều lệnh mới trong một lượt.
- **AI tự dựng hoặc reset dữ liệu lab giùm Đạt.** Lý do: theo bảng vai trò, seed và fixture là phần của AI. Đạt từng gõ sai khối reset (`order_21~`). Đạt chỉ gõ lệnh trọng tâm.
- **Khung bài tập về nhà (`connect`, env, `Promise.all`) do AI viết, thân hàm `book()` do Đạt gõ.** Lý do: theo ranh giới vai trò trong `CLAUDE.md`.

## Work performed
- Đã bật `advance-be-redis` bằng `bash labs/lesson-06-redis/00-containers.sh up main`. Kết quả: đúng cấu hình, `PONG`.
- Đã chạy demo trên lab, các key dùng tiền tố `l06:`:
  - Hàng đợi: `l06:q:orders`, `l06:q:processing`.
  - ZSET: `l06:best:2026-11-10`, `l06:best:{s1}:2026-11-09|10`. Hai key gắn tag có TTL 8 ngày.
  - Delay task: race 2 worker kiểu ngây thơ cho ra `o1-by-A o1-by-B`. Bản đã sửa bằng `ZREM` cho ra `o1-by-A`.
  - Khóa: `l06:lock:FA634:A34_S012C`. Gỡ bằng `--eval /lab/lua/lock-release.lua` lần lượt trả `0` rồi `1`.
  - Fencing: `INCR` lần lượt trả 33 rồi 34. Key đã xóa.
- Đã bật `up cluster`, chạy `CLUSTER KEYSLOT` (`cart:u34`→1345, `order:u34`→14768, `cart:{u34}`=`order:{u34}`→5609, `cart:{u35}`→1480), rồi `down cluster`.
- Đã tạo `labs/lesson-06-redis/my-solution.mjs` (khung). Đạt điền `book()`.
  - Lần chạy đầu crash vì `client,eval` (dấu phẩy) gọi nhầm `eval` của JS và báo `SyntaxError`. Khóa vẫn treo cho tới hết TTL.
  - Đạt sửa xong thì chạy được.
- Đã đổi teacher mode: rung 2, rồi về 0. Level 3 cho phỏng vấn, rồi về 2.
- Đã thêm 2 memory: `video-first-ask-on-demand.md`, `practice-concept-before-commands.md`.

0 redactions applied.

## Verification
| Check | Command | Outcome | When |
|---|---|---|---|
| Bài tập slide 43 | `HW_CMD="node my-solution.mjs" bash hw-check.sh` (cwd `labs/lesson-06-redis`) | ✔ H1–H5. 10/10 vòng, 20/20 token khác nhau, H5 thấy PTTL 50 ms, `hw-check-holder2` vẫn còn | Sau khi Đạt sửa dòng 51 |
| Chạy bài làm | `node my-solution.mjs` | `request 1: đã đặt đc ghế` / `request 2: ghế đang có người giữ`, exit 0 | Cùng lúc |
| Teacher state | `node scripts/teacher.mjs status` | Level 2 (local session), Nấc 0 | Cuối phiên |

Not run:
- Sau khi Đạt sửa lỗi `}` thừa ở dòng 47 thì chưa chạy lại `hw-check.sh`. Lý do: Đạt chưa sửa, và lỗi này bộ chấm không kiểm tra.
- Lab fencing chặng 8 và lab cluster `MOVED` chặng 7. Lý do: hết thời gian, để tùy chọn.

## Open risks and blockers
- Type: question. Owner: Đạt. Impact: có commit `labs/lesson-06-redis/my-solution.mjs` vào repo public hay không. Chưa được hỏi, mặc định là không commit.
- Type: risk. Owner: agent kế tiếp. Impact: trên máy khác (Home PC) thì `my-solution.mjs` chưa có, vì file chưa commit.

## Exact next actions
1. **First safe step**: chạy `node scripts/teacher.mjs status` để xác nhận Level 2 và Nấc 0, rồi hỏi Đạt đang ở đâu. Nếu Đạt đang xem video Khóa 3 Bài 04 thì chỉ trả lời đúng câu Đạt hỏi.
2. Nhắc Đạt sửa dòng 47 của `labs/lesson-06-redis/my-solution.mjs` (`A34_S012C}` thành `A34_S012C`), rồi hỏi Đạt có muốn commit không.
3. Nếu Đạt muốn ôn Redis trước, đi theo 3 điểm yếu của bài phỏng vấn, dùng ví dụ đời thường trước:
   - (a) Chọn kiểu dữ liệu theo thao tác: xếp hạng thì ZSET, khóa thì String `SET NX PX`, sửa lẻ field thì Hash. Câu 10 được 4/10.
   - (b) Redis không phải lớp bảo đảm cuối: DB `UNIQUE` hoặc fencing token (câu 4, câu 9).
   - (c) `maxmemory-policy` theo vai trò: cache dùng LFU, dữ liệu quan trọng dùng `noeviction`, nên tách instance (câu 2, câu 10).
4. **Cập nhật 17:40 cùng ngày: bỏ lộ trình theo cụm cũ, chuyển sang học theo đúng số thứ tự bài trong từng khóa.** Bài tiếp theo là **Advanced Backend Bài 4 Codebase Structure**. Sau đó lần lượt Bài 5, 8, 10, 11, 13, 15, 16. Các bài 1, 2, 3, 6, 7, 12, 14 đã xong. Repo không có file cho Bài 9. Học xong Advanced Backend mới sang Khóa 3 (01 → 09), cuối cùng là Kafka. Khi tới Khóa 3 Bài 04 thì dùng `reports/Khóa 3. Khóa Học System Design Highly Concurrent Systems Cùng Roninhub/k2_lesson_04_caching_teacher_guide.html` và `plans/handoffs/k2-lesson-04-caching-guide-ready-20261103.md` (lab dùng Redis `6381`).
5. Lịch mỗi ngày: sáng xem video (1 bài/ngày), chiều lab rồi phỏng vấn thử 2 phần (xem memory `daily-mock-interview-mix`), tối xem video bài mới cộng 30 phút chỉnh CV, Chủ nhật nghỉ nửa ngày.

## Source pointers
- `CLAUDE.md` (`## Live Coding Pair-Teacher Protocol`), `.teacher/config.json`, `scripts/teacher.mjs`
- `Tài Liệu/advanced_backend/6. Redis.md` (slide gốc Bài 06. Slide 43 là đề bài tập về nhà)
- `reports/advanced_backend/lesson_06_redis_teacher_guide.html` (chặng 1–9, cheat sheet)
- `labs/lesson-06-redis/00-containers.sh`, `hw-check.sh`, `hw-solution.mjs` (lời giải mẫu, không cho Đạt xem trước), `my-solution.mjs`
- `labs/lesson-06-redis/lua/lock-release.lua`, `lock-acquire-fenced.lua`, `fenced-write.lua`, `delay-claim.lua`
- `Tài Liệu/Khóa 3. Khóa Học System Design Highly Concurrent Systems Cùng Roninhub/04. Caching.md` (Trang 16: Token Bucket)
- `plans/handoffs/k2-lesson-04-caching-guide-ready-20261103.md`
- `plans/handoffs/lesson06-redis-stage5-and-teacher-mode-20261103-1729.md` (handoff trước đó)
