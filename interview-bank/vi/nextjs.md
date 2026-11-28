# Next.js — Câu hỏi phỏng vấn (50 câu)

Cách dùng: đọc câu hỏi, tự nói thành tiếng 30–60 giây, rồi mới đối chiếu "Ý trả lời" và luyện luôn câu "Hỏi xoáy tiếp". Nội dung theo **Next.js 15** (App Router là chính); chỗ nào khác ở bản mới hơn (Next.js 16) có ghi chú `(ở bản mới hơn: …)`.

| Cấp độ | Số câu | Trọng tâm |
| --- | --- | --- |
| [Junior](#junior-20) | 1–20 | Routing, file conventions, Server vs Client Component, Link/Image/Font |
| [Middle](#middle-20) | 21–40 | Data fetching, caching/revalidate, Server Actions, middleware auth, Route Handlers, metadata, streaming |
| [Senior](#senior-10) | 41–50 | 4 lớp cache & invalidation, trade-off rendering, Core Web Vitals, bảo mật, self-host, failure modes |

Nguồn gốc: `S` = [../sources/nextjs-interview-questions/README.md](../sources/nextjs-interview-questions/README.md); "bổ sung" = viết thêm từ docs chính thức.

---

## Junior (20)

### 1. Next.js là gì và khác React thuần ở điểm nào?
`Junior` · nguồn: [S — Common #1, #6](../sources/nextjs-interview-questions/README.md#what-are-the-differences-between-nextjs-and-reactjs)

**Ý trả lời:**
- React là thư viện UI; Next.js là **framework full-stack** dựng trên React: có sẵn routing theo file, rendering phía server (SSR/SSG/ISR, streaming), Server Components, Server Actions, Route Handlers.
- Có sẵn tối ưu: `next/image`, `next/font`, `next/script`, code splitting theo route, prefetch khi điều hướng.
- Bundler: Turbopack cho `next dev` đã stable từ Next.js 15 (`next build` vẫn mặc định Webpack ở 15).
- Đổi lại: phải hiểu ranh giới server/client và cơ chế cache — đây là chỗ hay bị hỏi sâu.

**Hỏi xoáy tiếp:** Khi nào không cần Next.js? → Khi app là SPA nội bộ sau đăng nhập, không cần SEO/SSR, dùng Vite + React đủ gọn; hoặc khi team đã có backend riêng và chỉ cần client thuần. *(ở bản mới hơn: Next.js 16 dùng Turbopack mặc định cho cả `next build`.)*

### 2. App Router khác Pages Router thế nào?
`Junior` · nguồn: [S — App Router #18](../sources/nextjs-interview-questions/README.md#one-of-the-main-differences-between-the-app-router-and-the-pages-router-in-nextjs)

**Ý trả lời:**
- App Router (`app/`) dựa trên **React Server Components**: component mặc định chạy ở server, chỉ phần có `'use client'` mới gửi JS xuống trình duyệt.
- Có nested layout, `loading.js`/`error.js` theo từng segment, streaming với Suspense, Server Actions.
- Data fetching: `await` trực tiếp trong component thay cho `getServerSideProps`/`getStaticProps` của Pages Router (`pages/`).
- Pages Router vẫn được hỗ trợ nhưng tính năng mới chủ yếu ra cho App Router.

**Hỏi xoáy tiếp:** Hai router có chạy chung một project được không? → Được, Next.js cho phép `app/` và `pages/` cùng tồn tại để migrate dần; nhưng không được trùng route giữa hai thư mục.

### 3. File-based routing trong App Router hoạt động thế nào? `page` và `layout` khác nhau ra sao?
`Junior` · nguồn: [S — App Router #2](../sources/nextjs-interview-questions/README.md#how-do-you-create-a-route-in-the-app-router)

**Ý trả lời:**
- Mỗi thư mục trong `app/` là một **route segment**; URL chỉ "public" khi trong thư mục có `page.tsx`.
- `layout.tsx` bọc các page con, **giữ nguyên state khi điều hướng** giữa các page con (không re-mount).
- Các file đặc biệt khác: `loading`, `error`, `not-found`, `template`, `route` (API), `default` (parallel routes).
- File khác (component, util) để trong `app/` vẫn không thành route nếu không phải `page`/`route` → có thể colocate.

**Hỏi xoáy tiếp:** Root layout có yêu cầu gì bắt buộc? → `app/layout.tsx` là bắt buộc, phải tự render thẻ `<html>` và `<body>`; nó là Server Component và không re-render khi chuyển trang.

### 4. `layout.js` khác `template.js` thế nào?
`Junior` · nguồn: [S — App Router #39](../sources/nextjs-interview-questions/README.md#what-is-the-templatejs-file-in-app-router)

**Ý trả lời:**
- `layout` được giữ lại khi điều hướng giữa các route con → state, input, scroll trong layout không mất.
- `template` cũng bọc children nhưng **tạo instance mới mỗi lần điều hướng** → state reset, `useEffect` chạy lại.
- Dùng template khi cần: animation enter/exit mỗi trang, log page view bằng effect, reset form theo trang.
- Thứ tự lồng: `layout` → `template` → `error` → `loading` → `not-found` → `page`.

**Hỏi xoáy tiếp:** Muốn reset state một Client Component khi `params` đổi mà không dùng template? → Gán `key={params.id}` cho component đó, React sẽ mount lại khi key đổi.

### 5. `loading.js` dùng để làm gì?
`Junior` · nguồn: [S — App Router #37](../sources/nextjs-interview-questions/README.md#what-is-the-loadingjs-file-in-app-router)

**Ý trả lời:**
- Next.js tự bọc `page` (và các segment con) trong `<Suspense fallback={<Loading/>}>`.
- Khi điều hướng, fallback hiện **ngay lập tức** (được prefetch và cache sẵn), layout dùng chung vẫn tương tác được.
- Server stream phần UI thật xuống khi data sẵn sàng → cải thiện cảm giác tốc độ (TTFB/FCP).
- Muốn chi tiết hơn (từng khối) thì tự đặt `<Suspense>` trong page.

**Hỏi xoáy tiếp:** `loading.js` có bọc được layout cùng cấp không? → Không, nó nằm *bên trong* layout cùng segment; data chậm trong layout sẽ chặn cả segment, nên đẩy fetch chậm xuống page hoặc component con có Suspense riêng.

### 6. `error.js` và `global-error.js` hoạt động thế nào?
`Junior` · nguồn: [S — App Router #44](../sources/nextjs-interview-questions/README.md#how-do-you-handle-error-boundaries-in-app-router)

**Ý trả lời:**
- `error.js` là **React Error Boundary** cho segment đó, bắt buộc là Client Component (`'use client'`).
- Nhận props `error` (có `digest` để đối chiếu log server) và `reset()` để thử render lại.
- Lỗi được "khoanh vùng": chỉ segment lỗi bị thay bằng UI lỗi, layout phía trên vẫn chạy.
- `error.js` không bắt lỗi của `layout` cùng cấp → lỗi root layout cần `app/global-error.js` (phải tự render `<html><body>`).

**Hỏi xoáy tiếp:** Lỗi từ Server Component có lộ message ra client không? → Ở production, message bị ẩn, client chỉ nhận thông báo chung + `digest`; chi tiết nằm trong log server.

### 7. Xử lý trang 404 trong App Router thế nào?
`Junior` · nguồn: [S — App Router #38](../sources/nextjs-interview-questions/README.md#how-do-you-handle-not-found-pages-in-app-router)

**Ý trả lời:**
- Tạo `not-found.tsx` để định nghĩa UI 404; `app/not-found.tsx` xử lý mọi URL không khớp route.
- Trong page/Server Component, gọi `notFound()` từ `next/navigation` khi không tìm thấy dữ liệu (vd: sản phẩm không tồn tại).
- `notFound()` ném một lỗi đặc biệt → không cần `return` sau đó; response trả 404 nếu chưa bắt đầu stream.

```tsx
const product = await getProduct(id)
if (!product) notFound()
```

**Hỏi xoáy tiếp:** Có nên bọc `notFound()` trong `try/catch` không? → Không; nó hoạt động bằng cách throw, catch lại sẽ nuốt mất. Nếu bắt buộc catch thì dùng `unstable_rethrow` để ném lại lỗi nội bộ của Next.

### 8. Dynamic route, catch-all và optional catch-all khác nhau thế nào?
`Junior` · nguồn: [S — App Router #3](../sources/nextjs-interview-questions/README.md#how-do-you-create-a-dynamic-route-with-app-router-in-nextjs)

**Ý trả lời:**
- `[slug]` khớp một đoạn: `/blog/a` → `{ slug: 'a' }`.
- `[...slug]` khớp nhiều đoạn: `/docs/a/b` → `{ slug: ['a','b'] }`, nhưng không khớp `/docs`.
- `[[...slug]]` giống trên nhưng khớp cả `/docs` (slug là `undefined`).
- **Next.js 15:** `params` và `searchParams` là **Promise**, phải `await`.

```tsx
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
}
```

**Hỏi xoáy tiếp:** Vì sao Next 15 đổi `params` thành async? → Để framework biết chính xác lúc nào code cần dữ liệu của request, từ đó render sẵn phần còn lại (chuẩn bị cho PPR). Bản 15 vẫn cho truy cập đồng bộ kèm cảnh báo; có codemod `next-async-request-api`. *(ở bản mới hơn: Next.js 16 bỏ hẳn truy cập đồng bộ.)*

### 9. Route group `(folder)` dùng để làm gì?
`Junior` · nguồn: [S — App Router #34](../sources/nextjs-interview-questions/README.md#how-do-you-create-route-groups-in-the-app-router)

**Ý trả lời:**
- Thư mục có ngoặc tròn `(marketing)`, `(dashboard)` **không xuất hiện trong URL**.
- Dùng để tổ chức code theo team/khu vực, và cho mỗi nhóm một layout riêng (vd: trang public có header marketing, khu admin có sidebar).
- Có thể tạo nhiều root layout bằng cách đặt `layout.tsx` (có `<html>`) trong từng group.

**Hỏi xoáy tiếp:** Có rủi ro gì? → Hai group không được định nghĩa cùng một URL (vd `(a)/about` và `(b)/about`) → lỗi build; và điều hướng giữa hai root layout khác nhau gây full page reload.

### 10. Server Component và Client Component khác nhau thế nào?
`Junior` · nguồn: [S — App Router #43, #45](../sources/nextjs-interview-questions/README.md#how-do-you-differentiate-between-server-and-client-components-in-nextjs)

**Ý trả lời:**
- Trong App Router, component **mặc định là Server Component**: chạy ở server, được `async/await`, truy cập DB/secret trực tiếp, **không gửi JS** xuống client.
- Client Component (`'use client'`): dùng được state, effect, event handler, browser API; vẫn được pre-render HTML ở server rồi hydrate ở client.
- Server Component không dùng được `useState`, `useEffect`, `onClick`.
- Quy tắc: fetch dữ liệu ở server, chỉ phần tương tác mới là client.

**Hỏi xoáy tiếp:** Client Component có chạy ở server không? → Có, lúc pre-render HTML lần đầu; nên đừng truy cập `window` trực tiếp khi render, hãy để trong `useEffect`.

### 11. Đặt `'use client'` ở đâu cho đúng? Có import Server Component vào Client Component được không?
`Junior` · nguồn: [S — App Router #19](../sources/nextjs-interview-questions/README.md#what-is-the-use-of-the-use-client-directive-in-nextjs)

**Ý trả lời:**
- `'use client'` đánh dấu **ranh giới**: file đó và mọi thứ nó import đều vào bundle client.
- Đặt càng thấp càng tốt (lá của cây: nút, form, bảng tương tác), tránh đặt ở layout/page lớn.
- Không import trực tiếp Server Component vào Client Component được, nhưng **truyền qua `children`/props** thì được.
- Props từ server sang client phải **serializable** (không truyền function thường, class instance).

**Hỏi xoáy tiếp:** Thư viện bên thứ ba dùng hook nhưng thiếu `'use client'` thì sao? → Tạo file wrapper có `'use client'` re-export component đó rồi dùng wrapper trong Server Component.

### 12. `'use client'` và `'use server'` khác nhau thế nào?
`Junior` · nguồn: [S — App Router #23](../sources/nextjs-interview-questions/README.md#the-difference-between-use-server-and-use-client-in-nextjs)

**Ý trả lời:**
- `'use client'`: đánh dấu **component** chạy được ở client (ranh giới bundle).
- `'use server'`: đánh dấu **function** là Server Function/Server Action — client gọi được qua một request POST.
- `'use server'` **không** có nghĩa "đây là Server Component"; Server Component là mặc định, không cần directive.
- Đặt `'use server'` đầu file (mọi export là action) hoặc đầu thân hàm async (action inline trong Server Component).

**Hỏi xoáy tiếp:** Muốn chặn một module chỉ được dùng ở server thì dùng gì? → `import 'server-only'` ở đầu file; nếu Client Component import nhầm sẽ lỗi build.

### 13. Component `<Link>` làm gì? Prefetch hoạt động ra sao?
`Junior` · nguồn: [S — Common #8](../sources/nextjs-interview-questions/README.md#what-is-the-link-component-in-nextjs)

**Ý trả lời:**
- `<Link>` điều hướng **phía client** (soft navigation): không reload trang, giữ layout và state chung.
- Tự **prefetch** route khi link xuất hiện trong viewport (chỉ ở production).
- Route tĩnh: prefetch toàn bộ; route động: prefetch tới `loading.js` gần nhất để hiện fallback ngay.
- Tắt bằng `prefetch={false}` khi trang có quá nhiều link (vd bảng 1000 dòng).

**Hỏi xoáy tiếp:** Khi nào dùng thẻ `<a>` thường thay vì `Link`? → Link ra domain ngoài, file download, hoặc khi cố ý muốn full reload.

### 14. `useRouter`, `usePathname`, `useSearchParams` trong App Router dùng thế nào? `push` khác `replace` ra sao?
`Junior` · nguồn: [S — Common #9, #10](../sources/nextjs-interview-questions/README.md#what-is-the-difference-between-push-and-replace-in-userouter)

**Ý trả lời:**
- Import từ **`next/navigation`** (không phải `next/router` của Pages Router); chỉ dùng trong Client Component.
- `router.push(url)` thêm entry vào history (Back quay lại được); `router.replace(url)` ghi đè entry hiện tại.
- `router.refresh()` lấy lại RSC payload của route hiện tại mà vẫn giữ state client.
- `usePathname()` lấy path, `useSearchParams()` lấy query (read-only, muốn đổi thì tạo URL mới rồi push/replace).

**Hỏi xoáy tiếp:** Dùng `useSearchParams` trong trang tĩnh có vấn đề gì? → Phần đó phải render ở client; cần bọc trong `<Suspense>`, nếu không build báo lỗi (Next bắt buộc Suspense để không đẩy cả trang về client rendering).

### 15. `next/image` mang lại lợi ích gì?
`Junior` · nguồn: [S — Common #29](../sources/nextjs-interview-questions/README.md#what-is-the-image-component-in-nextjs)

**Ý trả lời:**
- Tự resize và chuyển sang định dạng hiện đại (WebP/AVIF) theo thiết bị, sinh `srcset`.
- Lazy load mặc định; bắt buộc có `width/height` hoặc `fill` → giữ chỗ, **tránh CLS**.
- Ảnh LCP (hero/banner) nên đặt `priority` để tải sớm, không lazy.
- Ảnh từ domain ngoài phải khai báo `images.remotePatterns` trong `next.config`.

**Hỏi xoáy tiếp:** `sizes` dùng để làm gì? → Cho trình duyệt biết ảnh chiếm bao nhiêu chiều rộng ở từng breakpoint để chọn bản vừa đủ; thiếu `sizes` với `fill` dễ tải ảnh quá lớn.

### 16. `next/font` tối ưu font thế nào?
`Junior` · nguồn: [S — Common #36](../sources/nextjs-interview-questions/README.md#how-do-you-optimize-fonts-in-nextjs)

**Ý trả lời:**
- Tải font (Google hoặc local) **lúc build** và tự host cùng app → không request ra Google lúc runtime, tốt cho privacy và tốc độ.
- Tự sinh fallback font có `size-adjust` → giảm nhảy layout (CLS) khi font thật tải xong.
- Dùng qua `className` hoặc CSS variable, thường khai báo một lần ở root layout.

**Hỏi xoáy tiếp:** Vì sao nên chỉ định `subsets: ['vietnamese']`? → Để chỉ tải phần glyph cần, file nhỏ hơn mà vẫn đủ dấu tiếng Việt.

### 17. Biến môi trường trong Next.js hoạt động thế nào?
`Junior` · nguồn: [S — Common #13](../sources/nextjs-interview-questions/README.md#how-do-you-handle-environment-variables-in-nextjs)

**Ý trả lời:**
- Đọc từ `.env`, `.env.local`, `.env.production`...; mặc định **chỉ có ở server**.
- Biến có tiền tố `NEXT_PUBLIC_` được **inline vào bundle client lúc build** → ai cũng đọc được.
- Secret (DB URL, API key) tuyệt đối không đặt `NEXT_PUBLIC_`.
- `.env.local` không commit lên git.

**Hỏi xoáy tiếp:** Build một image Docker dùng cho nhiều môi trường thì `NEXT_PUBLIC_` có vấn đề gì? → Giá trị đã bị "đóng băng" lúc build; muốn đổi theo môi trường phải build lại hoặc đọc config ở server rồi truyền xuống client.

### 18. `next/dynamic` dùng khi nào? `ssr: false` có ý nghĩa gì?
`Junior` · nguồn: [S — Common #62, #56](../sources/nextjs-interview-questions/README.md#what-is-the-purpose-of-nextdynamic)

**Ý trả lời:**
- `next/dynamic` = `React.lazy` + Suspense: tách component nặng ra chunk riêng, chỉ tải khi cần (chart, editor, map).
- `ssr: false` bỏ pre-render ở server → dùng cho thư viện đụng `window`/`document`.
- **Next.js 15:** `ssr: false` không được dùng trong Server Component, phải gọi `dynamic()` trong một Client Component.
- Server Component vốn đã code-split tự nhiên, nên lazy-load chủ yếu áp dụng cho Client Component.

**Hỏi xoáy tiếp:** Lạm dụng `ssr: false` có hại gì? → Phần đó trống trong HTML ban đầu → xấu cho SEO và LCP, dễ gây layout shift.

### 19. Thư mục `public/` và static assets xử lý ra sao?
`Junior` · nguồn: [S — Common #15, #70](../sources/nextjs-interview-questions/README.md#what-is-the-public-folder-in-nextjs)

**Ý trả lời:**
- File trong `public/` phục vụ ở URL gốc: `public/logo.png` → `/logo.png`.
- Dùng cho favicon, robots tĩnh, ảnh, file tải về; không đặt file nhạy cảm vì ai cũng truy cập được.
- Tên file trong `public/` không được hash → nên cẩn thận cache lâu; đổi nội dung thì đổi tên file.
- Favicon, OG image cũng có thể dùng file convention trong `app/` (`icon.png`, `opengraph-image.tsx`).

**Hỏi xoáy tiếp:** Ảnh trong `public/` có được `next/image` tối ưu không? → Có, `<Image src="/hero.jpg">` vẫn qua image optimizer; import tĩnh (`import hero from './hero.jpg'`) còn tự có width/height và blur placeholder.

### 20. (Pages Router) `getServerSideProps` / `getStaticProps` khác nhau thế nào, và tương đương bên App Router là gì?
`Junior` · nguồn: [S — Pages Router #13](../sources/nextjs-interview-questions/README.md#what-is-the-difference-between-getstaticprops-and-getserversideprops)

**Ý trả lời:**
- `getStaticProps`: chạy lúc build (SSG), thêm `revalidate` thành ISR. `getServerSideProps`: chạy mỗi request (SSR).
- App Router không còn hai hàm này: `await` dữ liệu ngay trong Server Component.
- `getStaticProps` ≈ `fetch(url, { cache: 'force-cache' })` hoặc `export const revalidate = 60`.
- `getServerSideProps` ≈ route dynamic: `fetch(url, { cache: 'no-store' })`, dùng `cookies()`/`headers()`/`searchParams`, hoặc `export const dynamic = 'force-dynamic'`; `getStaticPaths` ≈ `generateStaticParams`.

**Hỏi xoáy tiếp:** `fallback` của `getStaticPaths` tương đương gì? → `dynamicParams` (mặc định `true`: path lạ được render lúc request rồi cache; `false`: trả 404).

---

## Middle (20)

### 21. Next.js 15 cache `fetch` mặc định thế nào? Làm sao bật cache và revalidate?
`Middle` · nguồn: [S — App Router #33](../sources/nextjs-interview-questions/README.md#what-is-the-fetch-api-in-nextjs-app-router)

**Ý trả lời:**
- **Từ Next.js 15, `fetch` mặc định KHÔNG lưu vào Data Cache** (`auto no cache`) — khác Next 14 (mặc định `force-cache`). Bẫy: nếu route không dùng Dynamic API thì route **vẫn được prerender tĩnh lúc `next build`** → fetch chỉ chạy 1 lần lúc build; muốn chạy mỗi request phải `cache: 'no-store'` hoặc dùng Dynamic API.
- Bật cache: `fetch(url, { cache: 'force-cache' })`.
- Cache có thời hạn: `{ next: { revalidate: 3600 } }` (stale-while-revalidate); gắn tag: `{ next: { tags: ['products'] } }` rồi `revalidateTag('products')`.
- Dù không cache, các `fetch` GET trùng URL trong cùng một lần render vẫn được **memoize** (gọi 1 lần).

**Hỏi xoáy tiếp:** Dùng Prisma/ORM thay vì `fetch` thì cache thế nào? → Dùng `React.cache` để dedupe trong request, `unstable_cache` (hoặc route segment config `revalidate`) để cache qua nhiều request. `use cache` là hướng mới nhưng vẫn experimental ở 15.

### 22. Static rendering và dynamic rendering khác nhau thế nào? Điều gì làm route thành dynamic?
`Middle` · nguồn: [S — Common #26](../sources/nextjs-interview-questions/README.md#what-is-the-difference-between-static-site-generation-and-server-side-rendering) + bổ sung — https://nextjs.org/docs/15/app/guides/caching

**Ý trả lời:**
- Static: render lúc build (hoặc khi revalidate), kết quả HTML + RSC payload lưu vào Full Route Cache → nhanh, rẻ.
- Dynamic: render mỗi request.
- Route thành dynamic khi dùng **Dynamic API**: `cookies()`, `headers()`, `searchParams`, `connection()`, `draftMode()`, hoặc có `fetch` ghi rõ `cache: 'no-store'` / `revalidate: 0`, hoặc `export const dynamic = 'force-dynamic'`. Fetch để mặc định (không option) **không** tự làm route dynamic.
- Ép tĩnh: `export const dynamic = 'force-static'`; kiểm tra bằng output `next build` (○ static / ƒ dynamic) hoặc Static Route Indicator khi dev.

**Hỏi xoáy tiếp:** Vì sao trang dashboard vô tình bị dynamic toàn bộ? → Thường do layout đọc `cookies()` để lấy user → mọi trang con đều dynamic. Cách giảm: đẩy phần cần user xuống component nhỏ bọc Suspense, hoặc đọc session ở client.

### 23. ISR trong App Router làm thế nào? `generateStaticParams` và `dynamicParams` dùng ra sao?
`Middle` · nguồn: [S — Common #28](../sources/nextjs-interview-questions/README.md#what-is-incremental-static-regeneration-isr-in-nextjs)

**Ý trả lời:**
- ISR = trang tĩnh nhưng được làm mới định kỳ hoặc theo sự kiện, không cần build lại toàn site.
- Theo thời gian: `export const revalidate = 60` hoặc `fetch(..., { next: { revalidate: 60 } })`.
- `generateStaticParams` trả về danh sách params để build sẵn (vd 100 sản phẩm hot); path khác render lần đầu khi có request rồi cache.
- `export const dynamicParams = false` → path không có trong danh sách trả 404.

**Hỏi xoáy tiếp:** Request đầu tiên sau khi hết hạn `revalidate` nhận dữ liệu gì? → Vẫn nhận bản cũ (stale), Next render lại ở nền; request sau mới thấy bản mới. Nếu render lại lỗi, bản cũ được giữ.

### 24. `revalidatePath`, `revalidateTag` và `router.refresh()` khác nhau thế nào?
`Middle` · nguồn: bổ sung — https://nextjs.org/docs/15/app/guides/caching

**Ý trả lời:**
- `revalidatePath('/products')`: xoá cache dữ liệu và render lại các segment dưới path đó.
- `revalidateTag('products')`: xoá mọi entry Data Cache gắn tag đó, bất kể nằm ở trang nào → chính xác hơn khi một dữ liệu dùng ở nhiều trang.
- Gọi trong Server Action thì Router Cache phía client cũng được làm mới ngay; gọi trong Route Handler (vd webhook) thì client đang mở có thể vẫn thấy payload cũ.
- `router.refresh()` là API client: chỉ xoá Router Cache và xin lại RSC payload, **không** đụng Data Cache/Full Route Cache.
- Next 15: gọi `revalidate*` trong lúc render sẽ báo lỗi — chỉ gọi trong Server Action/Route Handler.

**Hỏi xoáy tiếp:** Thiết kế tag thế nào cho trang chi tiết sản phẩm? → Gắn tag theo thực thể: `product:123` cho trang chi tiết và `products` cho danh sách; sửa 1 sản phẩm thì revalidate cả hai. *(ở bản mới hơn: Next.js 16 yêu cầu `revalidateTag(tag, profile)` và thêm `updateTag` cho read-your-writes.)*

### 25. Server Actions là gì và hoạt động thế nào?
`Middle` · nguồn: [S — App Router #24](../sources/nextjs-interview-questions/README.md#understand-the-concept-of-server-actions-in-nextjs)

**Ý trả lời:**
- Là hàm async có `'use server'`, chạy ở server nhưng gọi được từ client như gọi hàm; Next tạo endpoint ẩn, client gọi qua **POST** kèm action ID.
- Gắn vào `<form action={createTodo}>` → form vẫn submit được khi JS chưa tải (progressive enhancement); hoặc gọi trong event handler/`startTransition`.
- Sau khi ghi DB thường gọi `revalidatePath/Tag` hoặc `redirect()`; server trả về UI mới + dữ liệu trong cùng một roundtrip.
- Tham số và giá trị trả về phải serializable; body mặc định giới hạn 1MB (`serverActions.bodySizeLimit`).

```ts
'use server'
export async function createTodo(formData: FormData) {
  await db.todo.create({ data: { title: String(formData.get('title')) } })
  revalidatePath('/todos')
}
```

**Hỏi xoáy tiếp:** Có nên dùng Server Action để *đọc* dữ liệu không? → Không nên; client gọi action tuần tự từng cái một và không cache được. Đọc dữ liệu nên làm trong Server Component hoặc Route Handler.

### 26. `useActionState`, `useFormStatus`, `useOptimistic` dùng để làm gì với form?
`Middle` · nguồn: [S — App Router #15](../sources/nextjs-interview-questions/README.md#what-is-form-action-in-nextjs) + bổ sung — https://nextjs.org/docs/15/app/guides/forms

**Ý trả lời:**
- `useActionState(action, initialState)` (React 19, thay `useFormState` cũ): giữ state trả về từ action (lỗi validate, message) và cờ `pending`.
- `useFormStatus()` (từ `react-dom`): đọc trạng thái pending của form cha → disable nút Submit; phải dùng trong component con của `<form>`.
- `useOptimistic`: cập nhật UI ngay (vd thêm comment) trước khi server trả, tự rollback nếu action lỗi.
- `next/form` (`<Form>`, mới ở 15) dành cho form điều hướng kiểu GET (form tìm kiếm → trang kết quả có query string).

**Hỏi xoáy tiếp:** Action nhận tham số thế nào khi dùng với `useActionState`? → Chữ ký đổi thành `(prevState, formData)`; quên tham số `prevState` là lỗi kinh điển.

### 27. Validate input trong Server Action thế nào?
`Middle` · nguồn: [S — App Router #49](../sources/nextjs-interview-questions/README.md#how-to-validate-and-sanitize-input-data-in-nextjs-api-routes)

**Ý trả lời:**
- Không tin bất kỳ dữ liệu nào từ client, kể cả khi form đã validate HTML/JS — action là endpoint public.
- Dùng schema (Zod/Valibot): `safeParse(Object.fromEntries(formData))`.
- Lỗi validate thì **return** object lỗi (để `useActionState` hiển thị), không throw; throw dành cho lỗi bất ngờ (sẽ rơi vào `error.js`).
- Kiểm tra **auth + quyền** trong action trước khi ghi DB.

```ts
const parsed = schema.safeParse(Object.fromEntries(formData))
if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors }
```

**Hỏi xoáy tiếp:** Có nên chia sẻ schema giữa client và server? → Nên, dùng chung một schema để validate sớm ở client cho UX, nhưng server luôn validate lại.

### 28. Khi nào dùng Server Action, khi nào dùng Route Handler (hoặc gọi API NestJS riêng)?
`Middle` · nguồn: [S — App Router #27](../sources/nextjs-interview-questions/README.md#alternative-options-instead-of-server-actions-in-nextjs)

**Ý trả lời:**
- Server Action: mutation xuất phát từ UI của chính app Next (form, nút), cần revalidate UI ngay — ít boilerplate, type-safe.
- Route Handler: cần URL/HTTP rõ ràng — webhook (Stripe), mobile app hoặc bên thứ ba gọi vào, stream file, cần GET có cache.
- Backend riêng (NestJS): logic nghiệp vụ lớn, nhiều client dùng chung; Next đóng vai BFF, Server Component/Action gọi sang API.
- Server Action không có versioning/contract công khai → không hợp làm public API.

**Hỏi xoáy tiếp:** Dùng React Query với Server Action được không? → Được, gọi action trong `mutationFn`, rồi `invalidateQueries` hoặc dựa vào `revalidatePath`; nhưng chọn một nguồn sự thật cho cache để tránh dữ liệu lệch nhau.

### 29. Route Handler (`route.ts`) là gì? Có được cache không?
`Middle` · nguồn: [S — App Router #41](../sources/nextjs-interview-questions/README.md#what-are-route-handlers-vs-api-routes-in-app-router)

**Ý trả lời:**
- File `app/api/.../route.ts` export hàm theo HTTP method: `GET`, `POST`, `PUT`, `DELETE`...; dùng Web `Request`/`Response` (`NextRequest`/`NextResponse`).
- Thay cho API Routes `pages/api` của Pages Router.
- **Next.js 15: `GET` không còn cache mặc định**; muốn cache thì `export const dynamic = 'force-static'` (hoặc `revalidate`).
- Không được có `route.ts` và `page.tsx` cùng một segment.

**Hỏi xoáy tiếp:** Server Component có nên `fetch('/api/...')` route handler của chính app không? → Không; đó là một HTTP hop thừa (và lúc build không có server). Gọi thẳng hàm data/DAL từ Server Component.

### 30. Middleware trong Next.js làm được gì và có giới hạn gì?
`Middle` · nguồn: [S — App Router #14](../sources/nextjs-interview-questions/README.md#how-do-middleware-work-in-nextjs)

**Ý trả lời:**
- File `middleware.ts` ở root, chạy **trước** khi request vào route: redirect, rewrite, set header/cookie, chặn request.
- Lọc path bằng `config.matcher`; nên loại trừ `_next/static`, ảnh, favicon.
- Mặc định chạy Edge runtime (thiếu nhiều Node API); Node.js runtime: experimental từ 15.2, **stable từ 15.5** (`runtime: 'nodejs'`).
- Chỉ có **một** file middleware; `fetch` trong middleware không được cache; chạy cho mọi request khớp, kể cả prefetch → phải nhẹ.

**Hỏi xoáy tiếp:** Có nên query DB trong middleware không? → Hạn chế; nó nằm trên đường nóng của mọi request. Chỉ làm kiểm tra lạc quan (có cookie, JWT còn hạn), kiểm tra quyền thật để ở tầng data. *(ở bản mới hơn: Next.js 16 đổi tên `middleware` thành `proxy`, chạy Node.js runtime.)*

### 31. Làm auth/RBAC bằng middleware thế nào?
`Middle` · nguồn: [S — App Router #22](../sources/nextjs-interview-questions/README.md#explain-the-concept-of-authorization-in-middleware--routes-in-nextjs)

**Ý trả lời:**
- Middleware đọc cookie session/JWT, verify chữ ký (vd thư viện `jose` chạy được ở Edge), lấy role.
- Chưa đăng nhập → `NextResponse.redirect('/login?next=...')`; sai role vào `/admin` → redirect hoặc rewrite sang trang 403.
- Gom rule theo prefix (`/admin/*` cần `ADMIN`) để dễ bảo trì; matcher loại trừ asset.
- Đây là **lớp kiểm tra lạc quan**: vẫn phải kiểm tra quyền lại trong Server Component, Server Action, Route Handler.

```ts
export function middleware(req: NextRequest) {
  const token = req.cookies.get('session')?.value
  if (!token) return NextResponse.redirect(new URL('/login', req.url))
}
export const config = { matcher: ['/admin/:path*', '/dashboard/:path*'] }
```

**Hỏi xoáy tiếp:** Vì sao không chỉ tin middleware? → Matcher có thể sót route; Server Action gọi được bằng POST thẳng; và đã có lỗ hổng bypass middleware (CVE-2025-29927). Xem câu 47.

### 32. Lưu và đọc token/session trong App Router thế nào cho an toàn?
`Middle` · nguồn: [S — App Router #9, #29](../sources/nextjs-interview-questions/README.md#how-do-you-handle-authentication-tokens-in-nextjs)

**Ý trả lời:**
- Lưu session/JWT trong cookie `httpOnly`, `secure`, `sameSite=lax`; không để trong `localStorage` (dễ lộ qua XSS).
- Đọc bằng `const store = await cookies()` (**async ở Next 15**).
- Server Component chỉ **đọc** được cookie; set/xoá cookie trong Server Action, Route Handler hoặc middleware.
- Gom logic vào hàm `getSession()` bọc `React.cache` để nhiều component gọi mà chỉ verify một lần mỗi request.

**Hỏi xoáy tiếp:** Set cookie trong Server Action có ảnh hưởng cache không? → Có, `cookies().set/delete` trong Server Action làm mới Router Cache để UI phản ánh trạng thái đăng nhập mới.

### 33. Làm SEO với Metadata API thế nào?
`Middle` · nguồn: [S — Common #58, #59](../sources/nextjs-interview-questions/README.md#how-do-you-add-meta-tags-in-nextjs)

**Ý trả lời:**
- Tĩnh: `export const metadata = { title, description, openGraph }` trong layout/page; động: `export async function generateMetadata({ params })`.
- Chỉ dùng trong Server Component; metadata được merge từ root layout xuống page (`title.template` để có hậu tố chung).
- File convention: `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.png`, `manifest.ts`.
- `fetch` trong `generateMetadata` và trong page được memoize → không gọi API hai lần.

**Hỏi xoáy tiếp:** `generateMetadata` chậm có làm chậm trang không? → Từ 15.2, với trang dynamic Next có thể stream metadata sau UI ban đầu; riêng bot crawler (không chạy JS) vẫn nhận metadata trong `<head>` trước.

### 34. Streaming và Suspense trong App Router hoạt động thế nào?
`Middle` · nguồn: [S — App Router #42](../sources/nextjs-interview-questions/README.md#how-do-you-handle-streaming-and-suspense-in-app-router)

**Ý trả lời:**
- Server gửi HTML theo từng phần: phần sẵn sàng gửi trước, phần chậm hiển thị fallback và được stream vào khi xong.
- Cách dùng: `loading.js` cho cả segment, hoặc `<Suspense fallback>` bọc từng component async.
- Lợi ích: TTFB/FCP sớm hơn, không để một API chậm chặn cả trang; các khối Suspense độc lập tải song song.
- Nội dung stream vẫn nằm trong HTML response → crawler vẫn đọc được.

**Hỏi xoáy tiếp:** Gọi `notFound()` bên trong một khối đang stream thì status code là gì? → Header đã gửi (200) nên không đổi được status; Next chèn `<meta name="robots" content="noindex">`. Kiểm tra tồn tại dữ liệu nên làm trước khi stream (ở page, ngoài Suspense).

### 35. Parallel Routes và Intercepting Routes dùng để làm gì?
`Middle` · nguồn: [S — App Router #35, #36](../sources/nextjs-interview-questions/README.md#what-are-parallel-routes-in-nextjs-app-router)

**Ý trả lời:**
- Parallel routes: slot `@analytics`, `@team` render đồng thời trong một layout (nhận qua props), mỗi slot có loading/error riêng; cần `default.tsx` làm fallback khi slot không khớp URL.
- Intercepting routes: `(.)photo/[id]` chặn điều hướng client để hiển thị route khác ngay trong ngữ cảnh hiện tại.
- Kết hợp hai cái → **modal có URL riêng**: click ảnh mở modal, chia sẻ link hoặc F5 thì mở trang ảnh đầy đủ, Back thì đóng modal.

**Hỏi xoáy tiếp:** Vì sao F5 trên URL modal lại ra trang đầy đủ? → Intercept chỉ áp dụng cho soft navigation; hard load đi thẳng tới route gốc. *(ở bản mới hơn: Next.js 16 bắt buộc mọi slot có `default.js`, thiếu là lỗi build.)*

### 36. Làm bộ lọc/phân trang lưu trên URL (URL-state filters) thế nào?
`Middle` · nguồn: bổ sung — https://nextjs.org/docs/15/app/api-reference/functions/use-search-params

**Ý trả lời:**
- Lưu filter/sort/page vào query string → share link được, Back/Forward đúng, server render đúng ngay lần đầu.
- Server: page nhận `searchParams` (Promise ở 15), parse/validate (Zod) rồi query DB.
- Client: `useSearchParams` + `usePathname` + `router.replace(`${pathname}?${params}`)` (replace để không spam history khi gõ); debounce ô tìm kiếm.
- Dùng `useTransition` để giữ UI cũ trong lúc tải, hoặc đặt `key` cho Suspense theo query để hiện skeleton.

**Hỏi xoáy tiếp:** Bảng TanStack Table phía client đồng bộ với URL thế nào? → Coi URL là nguồn sự thật: state sort/pagination của table đọc từ `searchParams`, khi đổi thì cập nhật URL chứ không giữ state riêng, tránh hai nguồn lệch nhau.

### 37. Dùng React Query (TanStack Query) với App Router thế nào?
`Middle` · nguồn: [S — App Router #32](../sources/nextjs-interview-questions/README.md#how-to-handle-global-state-management-in-nextjs-with-the-app-router) + bổ sung — https://nextjs.org/docs/15/app/getting-started/fetching-data

**Ý trả lời:**
- Provider là Client Component; tạo `QueryClient` một lần bằng `useState(() => new QueryClient())`, không tạo ở module scope trên server (rò dữ liệu giữa các user).
- Prefetch ở Server Component: `await queryClient.prefetchQuery(...)` → `<HydrationBoundary state={dehydrate(queryClient)}>` → client `useQuery` có data ngay, không loading.
- Đặt `staleTime` > 0 để client không refetch ngay sau hydrate.
- Dùng React Query cho dữ liệu cần polling, infinite scroll, mutation phức tạp ở client; dữ liệu tĩnh đơn giản thì Server Component fetch là đủ.

**Hỏi xoáy tiếp:** Global state (Redux/Zustand) trong App Router có lưu ý gì? → Store phải tạo theo request/khởi tạo ở client, không dùng biến global trên server; và không đọc store trong Server Component.

### 38. Làm sao tránh lộ secret hoặc dữ liệu nhạy cảm từ server xuống client?
`Middle` · nguồn: bổ sung — https://nextjs.org/docs/15/app/guides/data-security

**Ý trả lời:**
- Mọi props truyền từ Server sang Client Component đều nằm trong RSC payload → ai cũng xem được trong DevTools.
- Dùng **Data Access Layer**: module có `import 'server-only'`, kiểm tra quyền, trả về DTO tối thiểu (chỉ field cần hiển thị).
- Không truyền nguyên object user/DB row xuống Client Component; `process.env` chỉ đọc trong DAL.
- Thêm lớp bảo vệ: React Taint API (`experimental.taint`) — vẫn experimental, không thay được việc lọc dữ liệu.

**Hỏi xoáy tiếp:** Biến được closure trong Server Action inline có bị lộ không? → Next mã hoá các biến closure gửi xuống client, nhưng docs khuyên không dựa vào mã hoá để giấu dữ liệu nhạy cảm.

### 39. Redirect trong App Router có những cách nào?
`Middle` · nguồn: [S — Common #31](../sources/nextjs-interview-questions/README.md#how-do-you-handle-redirects-in-nextjs) + bổ sung — https://nextjs.org/docs/15/app/guides/redirecting

**Ý trả lời:**
- `redirect('/login')` (307) và `permanentRedirect('/new')` (308) từ `next/navigation`: dùng trong Server Component, Server Action, Route Handler.
- `useRouter().push()` trong Client Component (sau event).
- `redirects()` trong `next.config` cho redirect cố định (đổi URL cũ → mới), chạy trước middleware.
- `NextResponse.redirect()` trong middleware cho redirect có điều kiện (auth, locale).

**Hỏi xoáy tiếp:** Gọi `redirect()` trong `try/catch` có sao không? → `redirect()` hoạt động bằng throw, catch lại sẽ chặn redirect; gọi nó ngoài `try` (sau khi xử lý xong).

### 40. (Pages Router) Migrate dự án Pages Router sang App Router thế nào?
`Middle` · nguồn: [S — App Router #20](../sources/nextjs-interview-questions/README.md#is-it-possible-to-use-both-app-router-and-pages-router-in-the-same-nextjs-application) + bổ sung — https://nextjs.org/docs/15/app/guides/migrating/app-router-migration

**Ý trả lời:**
- Migrate **dần**: `app/` và `pages/` chạy song song, chuyển từng route một (bắt đầu từ trang ít logic).
- `_app` + `_document` → `app/layout.tsx`; `next/head` → Metadata API; `next/router` → `next/navigation`.
- `getServerSideProps/getStaticProps` → fetch trong Server Component + cấu hình cache; API Routes → Route Handlers (có thể để lại sau).
- Rà lại thư viện dùng hook/context: bọc `'use client'` hoặc tách provider.

**Hỏi xoáy tiếp:** Điều hướng giữa trang `app/` và trang `pages/` có khác gì? → Là hard navigation (tải lại trang), không giữ state client; nên migrate theo cụm trang hay đi cùng nhau.

---

## Senior (10)

### 41. Kể tên 4 lớp cache trong Next.js App Router và mỗi lớp cache cái gì?
`Senior` · nguồn: bổ sung — https://nextjs.org/docs/15/app/guides/caching

**Ý trả lời:**
- **Request Memoization** (server, trong 1 request): `fetch` GET trùng URL/option trong cùng cây render chỉ chạy 1 lần; là tính năng của React, không cần revalidate.
- **Data Cache** (server, bền qua request **và qua deploy**): kết quả `fetch` có `force-cache`/`revalidate`/tag, hoặc `unstable_cache`.
- **Full Route Cache** (server): HTML + RSC payload của route tĩnh; bị xoá khi deploy mới hoặc khi data bên trong revalidate.
- **Router Cache** (client, trong bộ nhớ trình duyệt): RSC payload theo segment. Next 15: page có `staleTime` 0, layout và `loading` vẫn dùng lại, Back/Forward lấy từ cache.

**Hỏi xoáy tiếp:** Next 15 thay đổi gì về cache so với 14? → `fetch`, `GET` Route Handler và page trong Router Cache đều **không cache mặc định** nữa; muốn hành vi cũ phải bật rõ ràng (`force-cache`, `force-static`, `experimental.staleTimes`).

### 42. Sau khi update dữ liệu mà UI vẫn hiển thị dữ liệu cũ — debug thế nào?
`Senior` · nguồn: bổ sung — https://nextjs.org/docs/15/app/guides/caching

**Ý trả lời:**
- Xác định dữ liệu cũ nằm ở lớp nào: Data Cache (fetch có `force-cache`/`revalidate`), Full Route Cache (route tĩnh), Router Cache (client), hay cache ngoài (CDN, React Query).
- Revalidate trong **Route Handler** không làm mới Router Cache của tab đang mở → mutation từ UI nên dùng Server Action + `revalidateTag/Path`, hoặc `router.refresh()`.
- Kiểm tra tag có khớp không (`fetch` gắn `products` nhưng revalidate `product`), và route có lỡ thành static không (xem output `next build`) — bẫy hay gặp ở 15: fetch để mặc định không làm route dynamic, nên trang vẫn giữ dữ liệu lúc build.
- Self-host nhiều instance: cache mỗi instance riêng → revalidate ở pod A, pod B vẫn cũ (xem câu 48).

**Hỏi xoáy tiếp:** Khi nào chọn `revalidate` theo thời gian, khi nào theo sự kiện? → Theo thời gian khi chấp nhận trễ (danh mục, blog); theo sự kiện (tag) khi người dùng phải thấy ngay thay đổi của mình (giá, tồn kho, profile). Thực tế hay kết hợp: tag + `revalidate` dài làm lưới an toàn.

### 43. So sánh SSR, SSG, ISR, CSR và PPR — chọn chiến lược rendering thế nào?
`Senior` · nguồn: [S — Common #7](../sources/nextjs-interview-questions/README.md#what-is-the-difference-between-client-side-and-server-side-rendering-in-nextjs) + bổ sung — https://nextjs.org/docs/15/app/getting-started/partial-prerendering

**Ý trả lời:**
- SSG/ISR: nhanh nhất, rẻ, CDN cache được; hợp với trang public ít cá nhân hoá (landing, blog, danh mục). Đổi lại: dữ liệu có độ trễ.
- SSR (dynamic): luôn mới, cá nhân hoá được; tốn CPU mỗi request, TTFB phụ thuộc API chậm nhất (giảm bằng streaming).
- CSR: hợp cho phần tương tác nặng sau đăng nhập (bảng, chart); kém SEO và LCP.
- PPR: vỏ tĩnh phát ngay + "lỗ" dynamic stream vào trong cùng một response. Ở Next 15 là **experimental** (`experimental.ppr: 'incremental'`, chỉ có trên bản canary).

**Hỏi xoáy tiếp:** Trang chi tiết sản phẩm e-commerce chọn gì? → Thông tin sản phẩm là ISR + tag revalidate; giá/tồn kho/giỏ hàng cá nhân là phần dynamic bọc Suspense (hoặc fetch ở client). *(ở bản mới hơn: Next.js 16 bật PPR qua `cacheComponents`, bỏ `experimental.ppr`.)*

### 44. `React.cache`, `unstable_cache` và `use cache` khác nhau thế nào?
`Senior` · nguồn: bổ sung — https://nextjs.org/docs/15/app/api-reference/directives/use-cache

**Ý trả lời:**
- `React.cache(fn)`: memoize **trong một request** (giống Request Memoization cho hàm không phải `fetch`, vd Prisma); hết request là mất.
- `unstable_cache(fn, keys, { revalidate, tags })`: đưa kết quả vào Data Cache, dùng chung giữa các request — cách chính thức ở 15 cho ORM/DB.
- `'use cache'`: directive đánh dấu function/component/route là cacheable, đi kèm `cacheLife`/`cacheTag`; ở Next 15 là **experimental** (`experimental.useCache`/`dynamicIO`, canary) — không nên đưa lên production nếu team không chấp nhận API thay đổi.
- Key cache của `unstable_cache` gồm tham số hàm + `keyParts` → quên đưa biến phụ thuộc vào key là lỗi "dữ liệu user này hiện cho user khác".

**Hỏi xoáy tiếp:** Có được đọc `cookies()` bên trong hàm cache không? → Không; dữ liệu theo request không được nằm trong scope cache. Đọc cookie ở ngoài rồi truyền giá trị cần thiết làm tham số (và thành một phần của key). *(ở bản mới hơn: Next.js 16 dùng `cacheComponents: true`, `cacheLife`/`cacheTag` đã stable.)*

### 45. Tối ưu Core Web Vitals (LCP, INP, CLS) trong Next.js thế nào?
`Senior` · nguồn: [S — Common #71](../sources/nextjs-interview-questions/README.md#list-some-common-performance-optimization-techniques-in-nextjs)

**Ý trả lời:**
- **LCP** (tốt ≤ 2.5s): render ở server/static, ảnh hero dùng `next/image` + `priority`, font qua `next/font`, stream phần chậm thay vì chặn cả trang.
- **INP** (≤ 200ms): giảm JS client — giữ phần lớn UI là Server Component, `'use client'` ở lá, lazy-load widget nặng, dùng `useTransition` cho cập nhật lớn, ảo hoá bảng dài.
- **CLS** (≤ 0.1): ảnh có kích thước, skeleton/`loading.js` cùng kích thước nội dung thật, `next/font` tránh nhảy font.
- Script bên thứ ba qua `next/script` với `strategy="lazyOnload"`/`afterInteractive`; đo bằng `useReportWebVitals`, Lighthouse và dữ liệu thật (RUM).

**Hỏi xoáy tiếp:** Lighthouse điểm cao mà người dùng vẫn chậm? → Lighthouse là lab data trên một máy; phải nhìn field data (CrUX/RUM) theo thiết bị/mạng thật, đặc biệt INP chỉ đo đúng khi có tương tác thật.

### 46. Server Actions có những rủi ro bảo mật nào và Next.js bảo vệ sẵn những gì?
`Senior` · nguồn: [S — App Router #26](../sources/nextjs-interview-questions/README.md#whats-are-the-problem-of-using-server-actions-in-nextjs) + bổ sung — https://nextjs.org/docs/15/app/guides/data-security

**Ý trả lời:**
- Mỗi action được export và dùng là **một endpoint POST public** → phải tự xác thực, phân quyền (chống IDOR: kiểm tra `order.userId === session.userId`), validate input, rate limit.
- Next 15 có sẵn: action ID khó đoán và đổi theo build, loại bỏ action không dùng (dead code elimination), biến closure được mã hoá.
- Chống CSRF: chỉ nhận POST + so `Origin` với `Host`/`X-Forwarded-Host`; chạy sau reverse proxy khác domain thì khai `serverActions.allowedOrigins`.
- Không làm mutation khi render (GET); Next chặn set cookie/revalidate trong lúc render.

**Hỏi xoáy tiếp:** Ẩn nút "Xoá" với user thường có đủ bảo vệ không? → Không; ẩn UI chỉ là UX. Kẻ tấn công gọi thẳng action qua POST, nên kiểm tra quyền phải nằm trong action/DAL.

### 47. Vì sao không được dựa hoàn toàn vào middleware để bảo vệ route? Kể về CVE-2025-29927.
`Senior` · nguồn: [S — Common #63](../sources/nextjs-interview-questions/README.md#how-to-consider-security-in-nextjs-app-router) + bổ sung — https://vercel.com/blog/postmortem-on-next-js-middleware-bypass

**Ý trả lời:**
- CVE-2025-29927: kẻ tấn công gửi header nội bộ `x-middleware-subrequest` để **bỏ qua middleware hoàn toàn** → qua mặt auth nếu auth chỉ nằm ở middleware.
- Ảnh hưởng app self-host dùng `next start`/`output: 'standalone'`; Vercel, Netlify và static export không bị. Bản vá: **15.2.3**, 14.2.25 (backport 13.5.9, 12.3.5).
- Bài học: **defense in depth** — middleware chỉ redirect lạc quan; quyền thật kiểm tra ở Data Access Layer, Server Action, Route Handler, và cả backend API.
- Giảm thiểu khi chưa vá kịp: chặn header đó ở reverse proxy/WAF.

**Hỏi xoáy tiếp:** Kiểm tra auth ở layout có đủ không? → Không; layout không render lại khi điều hướng giữa các trang con và không bảo vệ Server Action/Route Handler. Kiểm tra gần dữ liệu nhất (DAL).

### 48. Self-host Next.js (Docker/K8s, nhiều instance) cần lưu ý gì?
`Senior` · nguồn: [S — Common #30](../sources/nextjs-interview-questions/README.md#how-do-you-deploy-a-nextjs-app-to-vercel) + bổ sung — https://nextjs.org/docs/15/app/guides/self-hosting

**Ý trả lời:**
- `output: 'standalone'` → image Docker gọn chỉ gồm file cần; image optimization tự dùng `sharp` ở 15 (không cần cài tay).
- Cache ISR/Data Cache mặc định lưu trên đĩa/bộ nhớ **từng instance** → nhiều pod thì lệch nhau; cấu hình `cacheHandler` dùng chung (Redis) để revalidate đồng bộ.
- Server Actions: đặt `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` giống nhau cho mọi instance; dùng `deploymentId` để giảm lỗi version skew khi rolling deploy.
- Reverse proxy (Nginx) phải tắt buffering (`X-Accel-Buffering: no`) thì streaming mới chạy; tự lo CDN cho `/_next/static` và header `Cache-Control`.

**Hỏi xoáy tiếp:** Rolling deploy làm user đang mở tab gặp lỗi gì? → Client cũ gọi Server Action/chunk JS của build cũ không còn trên server mới → lỗi "Failed to find Server Action" hoặc chunk 404; Next phát hiện lệch `deploymentId` thì chuyển sang hard navigation để tải bản mới.

### 49. Kể các failure mode/anti-pattern thường gặp khi làm App Router và cách xử lý.
`Senior` · nguồn: [S — App Router #21](../sources/nextjs-interview-questions/README.md#are-there-any-limitations-of-the-app-router-in-nextjs)

**Ý trả lời:**
- **Waterfall**: `await` tuần tự các API độc lập → dùng `Promise.all`, hoặc tách component + Suspense để fetch song song.
- **Ranh giới client đặt quá cao**: `'use client'` ở layout kéo cả cây vào bundle → đẩy xuống lá, truyền Server Component qua `children`.
- **Hydration mismatch**: render khác nhau server/client (`Date.now()`, `Math.random()`, locale, `typeof window`, HTML lồng sai như `<div>` trong `<p>`) → chuyển vào `useEffect` hoặc render client-only.
- **Vô tình dynamic toàn site**: đọc `cookies()`/`headers()` ở root layout → mất static/ISR, tăng chi phí server.

**Hỏi xoáy tiếp:** Làm sao phát hiện waterfall? → Xem server timing/trace (OpenTelemetry qua `instrumentation.ts`), hoặc log thời gian từng fetch; các khoảng thời gian nối đuôi nhau là dấu hiệu waterfall.

### 50. Quan sát (observability) và chạy tác vụ phụ sau response trong Next.js 15 thế nào?
`Senior` · nguồn: bổ sung — https://nextjs.org/docs/15/app/api-reference/functions/after

**Ý trả lời:**
- `instrumentation.ts` (stable ở 15): hàm `register()` khởi tạo OpenTelemetry/Sentry khi server start; `onRequestError` bắt mọi lỗi server (Server Component, Server Action, Route Handler, middleware) kèm ngữ cảnh router.
- `after(() => log())`: chạy việc phụ (log, analytics, sync) **sau khi** response đã stream xong, không làm user chờ; `unstable_after` ở 15.0, **stable từ 15.1**.
- Dùng được trong Server Component, Server Action, Route Handler, middleware.
- Lỗi ở client: `error.js` + `digest` để nối log client với log server.

**Hỏi xoáy tiếp:** Vì sao không dùng `promise` không `await` (fire-and-forget) thay cho `after`? → Trên serverless, function có thể bị dừng ngay khi response đóng nên promise bị cắt giữa chừng; `after` báo cho runtime giữ tác vụ đến khi xong.
