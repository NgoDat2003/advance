# React — Câu hỏi phỏng vấn (50 câu)

Cách dùng: đọc câu hỏi, tự nói thành tiếng 30–60 giây rồi mới mở phần **Ý trả lời**; luyện thêm phần **Hỏi xoáy tiếp** vì interviewer gần như luôn hỏi thêm. Nội dung đúng cho React 19; chủ đề riêng của Next.js (App Router, Server Actions) nằm ở file khác.

| Cấp độ | Số câu | Phạm vi | Câu |
| --- | --- | --- | --- |
| [Junior](#junior-20) | 20 | JSX, props/state, key, controlled input, hooks cơ bản, useEffect | 1–20 |
| [Middle](#middle-20) | 20 | Nguyên nhân re-render, memoization, custom hooks, context, forms, React Query, error boundary, React 19 Actions | 21–40 |
| [Senior](#senior-10) | 10 | Fiber, concurrent rendering, SSR/hydration, RSC, profiling, virtualization, state strategy, failure modes | 41–50 |

## Junior (20)

### 1. React là gì? Vì sao nhiều team chọn React?
`Junior` · nguồn: [fullstack-interviews câu 1–2](../sources/fullstack-interviews/frontend/react/README.md), [top-reactjs #1](../sources/top-reactjs-interview-questions/README.md#what-is-react-describe-the-benefits-of-react)

**Ý trả lời:**
- React là thư viện JavaScript để xây UI theo hướng **component** và **declarative**: mình mô tả UI theo state, React lo cập nhật DOM.
- Dữ liệu chảy một chiều (one-way data flow) từ cha xuống con qua props nên dễ đoán, dễ debug.
- Hệ sinh thái lớn (React Query, Zustand, React Hook Form, Next.js), cộng đồng đông, dễ tuyển người.
- Nó chỉ là thư viện view: routing, data fetching, form… phải tự chọn thêm thư viện hoặc dùng framework như Next.js.

**Hỏi xoáy tiếp:** "Declarative khác imperative ở đâu?" → Imperative là tự gọi `appendChild`, `classList.add` từng bước; declarative là trả về JSX theo state, React tự tính phần cần đổi.

### 2. JSX là gì và nó chạy như thế nào?
`Junior` · nguồn: [fullstack-interviews câu 6](../sources/fullstack-interviews/frontend/react/README.md), [top-reactjs #3](../sources/top-reactjs-interview-questions/README.md#what-is-jsx-and-how-does-it-work)

**Ý trả lời:**
- JSX là cú pháp mở rộng giống HTML viết trong JS; browser không hiểu JSX, phải qua compiler (Babel, SWC, esbuild).
- Với JSX transform mới, `<div className="a">Hi</div>` được biên dịch thành `jsx('div', { className: 'a', children: 'Hi' })` (import tự động từ `react/jsx-runtime`), không cần `import React` nữa.
- Kết quả là một **React element** — object JS thuần mô tả UI, chưa phải DOM thật.
- Khác HTML: `className`, `htmlFor`, camelCase event (`onClick`), `{}` để nhúng biểu thức JS; chuỗi trong JSX được escape tự động nên chống XSS cơ bản.

**Hỏi xoáy tiếp:** "Vậy khi nào vẫn bị XSS?" → Khi dùng `dangerouslySetInnerHTML` với dữ liệu chưa sanitize, hoặc nhét `javascript:` vào `href`.

### 3. React Element, React Component và React Node khác nhau thế nào?
`Junior` · nguồn: [top-reactjs #2](../sources/top-reactjs-interview-questions/README.md#what-is-the-difference-between-react-node-react-element-and-a-react-component)

**Ý trả lời:**
- **Component**: hàm (hoặc class) nhận props và trả về UI, ví dụ `function Button(props)`.
- **Element**: object bất biến mà JSX tạo ra, ví dụ `<Button />` — "bản mô tả" một lần render.
- **Node** (`ReactNode`): mọi thứ render được: element, string, number, `null`, `undefined`, boolean, mảng các node.
- Trong TypeScript, `children` thường type là `React.ReactNode`.

**Hỏi xoáy tiếp:** "`Button` và `<Button />` khác gì?" → `Button` là hàm (component), `<Button />` là element do React gọi hàm đó tạo ra; mình không tự gọi `Button()` vì sẽ phá hooks và reconciliation.

### 4. Props và state khác nhau thế nào?
`Junior` · nguồn: [fullstack-interviews câu 10–11](../sources/fullstack-interviews/frontend/react/README.md), [top-reactjs #4](../sources/top-reactjs-interview-questions/README.md#what-is-the-difference-between-state-and-props-in-react)

**Ý trả lời:**
- **Props**: dữ liệu cha truyền xuống, con chỉ đọc (read-only), giống tham số của hàm.
- **State**: dữ liệu nội bộ component tự quản lý, thay đổi qua setter và gây re-render.
- Muốn con thay đổi dữ liệu của cha thì cha truyền callback (`onChange`) xuống.
- Nguyên tắc: cái gì tính được từ props/state khác thì **không** lưu thành state riêng.

**Hỏi xoáy tiếp:** "Copy props vào state (`useState(props.value)`) có vấn đề gì?" → State chỉ lấy giá trị ban đầu, props đổi sau đó thì state không đổi theo → lệch dữ liệu; nên dùng thẳng props hoặc reset bằng `key`.

### 5. Vì sao không được mutate state trực tiếp?
`Junior` · nguồn: [top-reactjs #23](../sources/top-reactjs-interview-questions/README.md#why-does-react-recommend-against-mutating-state)

**Ý trả lời:**
- React so sánh state cũ/mới bằng `Object.is` (so tham chiếu). Mutate object cũ thì tham chiếu không đổi → React bỏ qua, UI không cập nhật.
- `React.memo`, `useMemo`, dependency array đều dựa vào so sánh tham chiếu, mutate làm chúng sai.
- Cách đúng: tạo object/array mới (`{...user, name}`, `[...list, item]`, `list.filter`, `toSorted`), hoặc dùng Immer cho state lồng sâu.

```jsx
// Sai: items.push(x); setItems(items);
setItems(prev => [...prev, x]); // Đúng: mảng mới
```

**Hỏi xoáy tiếp:** "`arr.sort()` trong render có sao không?" → `sort` mutate mảng gốc (có thể là state/props); dùng `toSorted()` hoặc `[...arr].sort()`.

### 6. Gọi setter của `useState` thì chuyện gì xảy ra? Khi nào dùng dạng callback `setX(prev => ...)`?
`Junior` · nguồn: [top-reactjs #12](../sources/top-reactjs-interview-questions/README.md#what-is-the-purpose-of-callback-function-argument-format-of-setstate-in-react-and-when-should-it-be-used), [top-reactjs #50](../sources/top-reactjs-interview-questions/README.md#explain-what-happens-when-the-usestate-setter-function-is-called-in-react), [fullstack-interviews câu 4](../sources/fullstack-interviews/frontend/react/README.md)

**Ý trả lời:**
- Setter không đổi biến ngay; nó **lên lịch** một lần render mới. Trong handler hiện tại, `count` vẫn là giá trị cũ (snapshot).
- Từ React 18, mọi cập nhật đều được **automatic batching** (kể cả trong `setTimeout`, promise) → nhiều `setX` chỉ gây 1 lần render.
- Nếu giá trị mới bằng cũ (`Object.is`), React có thể bỏ qua render.
- Dùng dạng callback khi giá trị mới phụ thuộc giá trị cũ, nhất là gọi nhiều lần liên tiếp hoặc trong closure cũ.

```jsx
setCount(count + 1); setCount(count + 1);       // chỉ +1
setCount(c => c + 1); setCount(c => c + 1);     // +2
```

**Hỏi xoáy tiếp:** "Muốn đọc giá trị mới ngay sau khi set thì làm sao?" → Tính giá trị mới ra biến rồi dùng biến đó; hoặc phản ứng ở lần render sau, không cố đọc state ngay sau setter.

### 7. `key` dùng để làm gì? Dùng index làm key có sao không?
`Junior` · nguồn: [fullstack-interviews câu 5](../sources/fullstack-interviews/frontend/react/README.md), [top-reactjs #5](../sources/top-reactjs-interview-questions/README.md#what-is-the-purpose-of-the-key-prop-in-react), [top-reactjs #6](../sources/top-reactjs-interview-questions/README.md#what-is-the-consequence-of-using-array-indices-as-the-value-for-keys-in-react)

**Ý trả lời:**
- `key` giúp React nhận diện phần tử nào là phần tử nào giữa các lần render của một list → giữ đúng state/DOM khi thêm, xóa, sắp xếp.
- Key phải **ổn định và duy nhất trong cùng list**, thường là `id` từ DB.
- Dùng index: khi chèn đầu/xóa/sort, state của item (input đang gõ, checkbox) bị "dính" sang item khác, và render thừa.
- Index chấp nhận được khi list tĩnh, không reorder, không có state bên trong item.

**Hỏi xoáy tiếp:** "Dùng `Math.random()` làm key được không?" → Không, key đổi mỗi render → React unmount/mount lại toàn bộ, mất state và rất chậm.

### 8. Controlled và uncontrolled component khác nhau thế nào?
`Junior` · nguồn: [fullstack-interviews câu 9](../sources/fullstack-interviews/frontend/react/README.md), [top-reactjs #7](../sources/top-reactjs-interview-questions/README.md#what-is-the-difference-between-controlled-and-uncontrolled-react-components)

**Ý trả lời:**
- **Controlled**: giá trị input do React state quyết định (`value` + `onChange`), state là "nguồn sự thật".
- **Uncontrolled**: DOM tự giữ giá trị, đọc qua `ref` hoặc `FormData` khi submit; dùng `defaultValue` để set giá trị ban đầu.
- Controlled tiện validate realtime, format, disable nút; nhưng mỗi phím gõ là một lần re-render.
- React Hook Form mặc định theo hướng uncontrolled (ref) nên form lớn ít re-render; React 19 form Actions cũng đọc `FormData`.

**Hỏi xoáy tiếp:** "Warning 'A component is changing an uncontrolled input to be controlled' là do đâu?" → `value` ban đầu là `undefined` rồi sau đó có giá trị; khởi tạo state là `''` thay vì `undefined`.

### 9. Render có điều kiện và render list trong React làm thế nào? Có bẫy gì?
`Junior` · nguồn: [fullstack-interviews câu 36](../sources/fullstack-interviews/frontend/react/README.md)

**Ý trả lời:**
- Điều kiện: `if` + `return` sớm, toán tử ba ngôi `a ? <A/> : <B/>`, hoặc `cond && <A/>`.
- List: `items.map(item => <Row key={item.id} {...item} />)`.
- Bẫy `&&`: nếu `cond` là số `0` thì React render ra chữ "0". Dùng `items.length > 0 && ...` hoặc ba ngôi.
- Trả về `null` để không render gì.

**Hỏi xoáy tiếp:** "Ẩn bằng điều kiện và ẩn bằng CSS khác gì?" → Ẩn bằng điều kiện là unmount, mất state; ẩn bằng CSS (`display: none`) thì component vẫn mounted, giữ state.

### 10. Fragment và Portal dùng để làm gì?
`Junior` · nguồn: [top-reactjs #20](../sources/top-reactjs-interview-questions/README.md#what-are-react-fragments-used-for), [top-reactjs #27](../sources/top-reactjs-interview-questions/README.md#what-are-react-portals-used-for)

**Ý trả lời:**
- **Fragment** (`<>...</>` hoặc `<Fragment key>`): gom nhiều phần tử mà không thêm thẻ `div` thừa (quan trọng với `<tr>`, flex/grid). Cần `key` thì phải dùng `<Fragment key={...}>`.
- **Portal** (`createPortal(children, domNode)`): render con ra một node DOM khác (thường `document.body`) — dùng cho modal, tooltip, dropdown để thoát `overflow: hidden` / `z-index` của cha.
- Portal vẫn nằm trong **cây React**: context vẫn truyền, event vẫn bubble theo cây React chứ không theo cây DOM.

**Hỏi xoáy tiếp:** "Click trong modal dùng Portal có bubble lên `onClick` của component cha không?" → Có, vì bubble theo cây React; muốn chặn thì `e.stopPropagation()`.

### 11. Xử lý sự kiện trong React khác DOM thuần thế nào?
`Junior` · nguồn: bổ sung

**Ý trả lời:**
- Truyền **hàm**, không gọi hàm: `onClick={handleClick}` hoặc `onClick={() => remove(id)}`, không phải `onClick={handleClick()}`.
- React bọc event thành **SyntheticEvent** (API giống nhau giữa browser), gắn listener ở root container (từ React 17), không còn event pooling.
- Tên camelCase, `e.preventDefault()` phải gọi tường minh (không `return false`).
- `onChange` của input trong React bắn theo từng phím gõ (giống `input` event của DOM).

**Hỏi xoáy tiếp:** "Viết `onClick={handleClick()}` thì bị gì?" → Hàm chạy ngay lúc render; nếu bên trong có `setState` thì gây vòng lặp render vô hạn.

### 12. Hooks là gì? Quy tắc dùng hooks?
`Junior` · nguồn: [fullstack-interviews câu 15–17](../sources/fullstack-interviews/frontend/react/README.md), [top-reactjs #9](../sources/top-reactjs-interview-questions/README.md#what-are-the-benefits-of-using-hooks-in-react), [top-reactjs #10](../sources/top-reactjs-interview-questions/README.md#what-are-the-rules-of-react-hooks)

**Ý trả lời:**
- Hooks là các hàm `use...` cho function component dùng state, effect, context, ref…; giúp tái sử dụng logic qua custom hook thay vì HOC/render props.
- Quy tắc 1: chỉ gọi ở **top level** — không trong `if`, vòng lặp, sau `return` sớm.
- Quy tắc 2: chỉ gọi trong function component hoặc custom hook.
- Lý do: React lưu state của hooks theo **thứ tự gọi**; đổi thứ tự là lấy nhầm state. ESLint `eslint-plugin-react-hooks` bắt lỗi này.

**Hỏi xoáy tiếp:** "Có hook nào được gọi trong `if` không?" → Có, `use()` của React 19 là ngoại lệ, gọi được có điều kiện (nhưng không trong try/catch).

### 13. `useEffect` dùng để làm gì? Dependency array ảnh hưởng thế nào?
`Junior` · nguồn: [fullstack-interviews câu 18](../sources/fullstack-interviews/frontend/react/README.md), [top-reactjs #13](../sources/top-reactjs-interview-questions/README.md#what-does-the-dependency-array-of-useeffect-affect)

**Ý trả lời:**
- `useEffect` để **đồng bộ component với hệ thống bên ngoài** (API, subscription, timer, DOM API, thư viện ngoài), chạy sau khi React commit lên màn hình.
- Không có array: chạy sau mọi lần render. `[]`: chạy sau lần mount đầu. `[a, b]`: chạy lại khi `a` hoặc `b` đổi (so `Object.is`).
- Phải khai báo đủ mọi giá trị reactive dùng bên trong; thiếu là bug stale data.
- Object/hàm tạo mới mỗi render đặt vào deps → effect chạy lại mỗi lần.

**Hỏi xoáy tiếp:** "Vì sao dev mode effect `[]` chạy 2 lần?" → Strict Mode cố tình mount → unmount → mount để lộ effect thiếu cleanup; production chỉ chạy 1 lần.

### 14. Cleanup function trong `useEffect` là gì và khi nào chạy?
`Junior` · nguồn: bổ sung

**Ý trả lời:**
- Là hàm `return` từ effect, dùng để dọn dẹp: hủy subscription, `clearInterval`, `removeEventListener`, abort request.
- Chạy **trước khi effect chạy lại** (deps đổi) và khi component **unmount**.
- Thiếu cleanup → memory leak, listener bị gắn chồng, `setState` lên component đã unmount.

```jsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id); // dọn khi unmount/deps đổi
}, []);
```

**Hỏi xoáy tiếp:** "Cleanup có đọc được state mới nhất không?" → Không, nó thấy giá trị của lần render đã tạo ra effect đó (closure cũ).

### 15. `useRef` dùng để làm gì? Khác `useState` chỗ nào?
`Junior` · nguồn: [fullstack-interviews câu 19](../sources/fullstack-interviews/frontend/react/README.md), [top-reactjs #14](../sources/top-reactjs-interview-questions/README.md#what-is-the-useref-hook-in-react-and-when-should-it-be-used)

**Ý trả lời:**
- `useRef` trả về object `{ current }` tồn tại suốt vòng đời component.
- Hai công dụng: (1) tham chiếu DOM (`ref={inputRef}` → `inputRef.current.focus()`), (2) giữ giá trị mutable không cần hiển thị: timer id, giá trị trước đó, cờ "đang submit".
- Đổi `ref.current` **không gây re-render**; đổi state thì có.
- Không đọc/ghi `ref.current` trong lúc render (trừ khởi tạo lazy), chỉ trong effect/handler.

**Hỏi xoáy tiếp:** "Lưu giá trị hiển thị lên UI vào ref được không?" → Không nên, UI sẽ không cập nhật vì ref không trigger render.

### 16. Class component và function component khác nhau thế nào? Hiện nay còn dùng class không?
`Junior` · nguồn: [fullstack-interviews câu 7](../sources/fullstack-interviews/frontend/react/README.md)

**Ý trả lời:**
- Class: `this.state`, `this.setState`, lifecycle (`componentDidMount`…); function: hooks.
- Function component gọn hơn, không lo `this`, tái sử dụng logic qua custom hook, hợp với React Compiler và các tính năng mới (Actions, `use`).
- Code mới viết function component. Class chỉ còn gặp ở codebase cũ và **Error Boundary** (vẫn chưa có hook tương đương).

**Hỏi xoáy tiếp:** "`useEffect` có tương đương `componentDidMount` không?" → Không hẳn; effect là "đồng bộ theo deps", chạy sau paint, và cần nghĩ theo hướng đồng bộ chứ không theo lifecycle.

### 17. Virtual DOM là gì? Vì sao React dùng nó?
`Junior` · nguồn: [fullstack-interviews câu 8](../sources/fullstack-interviews/frontend/react/README.md), [top-reactjs #45](../sources/top-reactjs-interview-questions/README.md#what-is-virtual-dom-in-react), [top-reactjs #46](../sources/top-reactjs-interview-questions/README.md#how-does-virtual-dom-in-react-work-what-are-its-benefits-and-downsides)

**Ý trả lời:**
- Virtual DOM là cây object JS mô tả UI. Mỗi lần render, React tạo cây mới, **diff** với cây cũ rồi chỉ áp dụng thay đổi tối thiểu lên DOM thật.
- Lợi ích chính là **mô hình lập trình**: viết declarative, "render lại toàn bộ" mà vẫn đủ nhanh; ngoài ra cho phép render ra nhiều môi trường (DOM, Native).
- Không phải lúc nào cũng nhanh hơn thao tác DOM tay; nó tốn bộ nhớ và CPU để diff. Svelte/Solid chọn hướng không dùng Virtual DOM.

**Hỏi xoáy tiếp:** "Virtual DOM có giống Shadow DOM không?" → Không; Shadow DOM là API của browser để đóng gói style/DOM cho Web Components, không liên quan.

### 18. Prop drilling là gì? Giải quyết thế nào?
`Junior` · nguồn: [fullstack-interviews câu 13](../sources/fullstack-interviews/frontend/react/README.md)

**Ý trả lời:**
- Prop drilling là truyền props qua nhiều tầng trung gian không dùng tới, chỉ để tới component sâu bên dưới.
- Cách 1: **composition** — truyền `children` hoặc component làm prop để bỏ bớt tầng trung gian.
- Cách 2: **Context** cho dữ liệu ít thay đổi (theme, user, locale).
- Cách 3: store ngoài (Zustand, Redux) cho client state dùng chung; server state thì dùng React Query.

**Hỏi xoáy tiếp:** "Drill 2–3 tầng có cần Context không?" → Thường không; props tường minh dễ đọc, dễ test hơn, chỉ dùng Context khi thật sự nhiều tầng/nhiều nơi.

### 19. Lifting state up và one-way data flow là gì?
`Junior` · nguồn: [top-reactjs #35](../sources/top-reactjs-interview-questions/README.md#explain-one-way-data-flow-of-react-and-its-benefits)

**Ý trả lời:**
- One-way data flow: dữ liệu đi từ cha xuống con qua props; con báo lên cha qua callback.
- Khi hai component anh em cần chung một dữ liệu, **đưa state lên cha chung gần nhất** (lifting state up) rồi truyền xuống.
- Lợi ích: mỗi dữ liệu có một nguồn sự thật, dễ truy vết ai đổi state.

**Hỏi xoáy tiếp:** "Lift state lên quá cao thì sao?" → Cả cây con bên dưới re-render mỗi lần đổi; nên giữ state càng gần nơi dùng càng tốt (colocation).

### 20. Strict Mode là gì? Vì sao component render 2 lần trong dev?
`Junior` · nguồn: [fullstack-interviews câu 21](../sources/fullstack-interviews/frontend/react/README.md), [top-reactjs #29](../sources/top-reactjs-interview-questions/README.md#what-is-react-strict-mode-and-what-are-its-benefits)

**Ý trả lời:**
- `<StrictMode>` chỉ có tác dụng ở **development**, không ảnh hưởng production.
- Nó gọi component (và initializer của `useState`/`useMemo`, updater function) **2 lần** để lộ render không thuần (pure).
- Nó chạy effect theo chu trình mount → cleanup → mount để lộ effect thiếu cleanup; React 19 làm tương tự với ref callback.
- Cảnh báo API cũ/không an toàn.

**Hỏi xoáy tiếp:** "Effect gọi API bị gọi 2 lần trong dev, có nên tắt Strict Mode?" → Không; thêm cleanup (AbortController/cờ ignore) hoặc dùng React Query, vì bug này cũng xảy ra thật khi component remount.

## Middle (20)

### 21. Khi nào một component re-render?
`Middle` · nguồn: [top-reactjs #19](../sources/top-reactjs-interview-questions/README.md#what-does-re-rendering-mean-in-react), [fullstack-interviews câu 22](../sources/fullstack-interviews/frontend/react/README.md)

**Ý trả lời:**
- 4 nguyên nhân: (1) state của chính nó đổi, (2) **cha re-render**, (3) context nó dùng đổi giá trị, (4) store ngoài nó subscribe đổi.
- Hiểu lầm phổ biến: "props đổi thì re-render". Thực ra cha render là con render, **kể cả props không đổi**, trừ khi con bọc `memo`.
- Re-render = gọi lại hàm component + diff; không đồng nghĩa với cập nhật DOM. Re-render thừa chỉ đáng lo khi nó chậm đo được.

**Hỏi xoáy tiếp:** "Làm sao biết component nào re-render và vì sao?" → React DevTools Profiler, bật "Highlight updates" và "Record why each component rendered".

### 22. `React.memo`, `useMemo`, `useCallback` khác nhau thế nào và khi nào nên dùng?
`Middle` · nguồn: [top-reactjs #15](../sources/top-reactjs-interview-questions/README.md#what-is-the-usecallback-hook-in-react-and-when-should-it-be-used), [top-reactjs #16](../sources/top-reactjs-interview-questions/README.md#what-is-the-usememo-hook-in-react-and-when-should-it-be-used), [fullstack-interviews câu 22](../sources/fullstack-interviews/frontend/react/README.md)

**Ý trả lời:**
- `React.memo(Comp)`: bỏ qua re-render con nếu props bằng nhau (so nông).
- `useMemo(() => calc(a), [a])`: nhớ **giá trị** tính toán nặng hoặc giữ tham chiếu object ổn định.
- `useCallback(fn, deps)`: nhớ **hàm**; bằng `useMemo(() => fn, deps)`.
- `useCallback`/`useMemo` chỉ có ích khi truyền xuống con đã `memo`, hoặc nằm trong deps của effect. Dùng tràn lan làm code rối mà không nhanh hơn.
- Với React Compiler, phần lớn memo thủ công được tự động hóa.

**Hỏi xoáy tiếp:** "Đã `memo` con mà con vẫn re-render, vì sao?" → Cha truyền object/array/hàm/JSX `children` tạo mới mỗi render, hoặc con dùng context đang đổi.

### 23. Stale closure là gì? Gặp ở đâu và sửa thế nào?
`Middle` · nguồn: bổ sung

**Ý trả lời:**
- Mỗi lần render tạo closure mới; hàm tạo ở render cũ (trong `setInterval`, effect `[]`, listener) vẫn "nhìn thấy" state cũ.
- Triệu chứng kinh điển: interval trong effect `[]` luôn đọc `count = 0`.
- Cách sửa: khai báo đúng deps; dùng updater `setCount(c => c + 1)`; lưu giá trị mới nhất vào `ref`; hoặc `useEffectEvent` (bản React 19.x mới) cho logic "đọc giá trị mới nhất nhưng không muốn effect chạy lại".

```jsx
useEffect(() => {
  const id = setInterval(() => setCount(c => c + 1), 1000);
  return () => clearInterval(id);
}, []);
```

**Hỏi xoáy tiếp:** "Sao không tắt ESLint `exhaustive-deps` cho nhanh?" → Tắt là giấu bug stale data; nên tái cấu trúc (đưa hàm vào trong effect, dùng updater) thay vì tắt rule.

### 24. `useEffect` và `useLayoutEffect` khác nhau thế nào?
`Middle` · nguồn: [top-reactjs #11](../sources/top-reactjs-interview-questions/README.md#what-is-the-difference-between-useeffect-and-uselayouteffect-in-react)

**Ý trả lời:**
- `useEffect` chạy **sau khi browser paint** → không chặn hiển thị, dùng cho hầu hết trường hợp.
- `useLayoutEffect` chạy **sau khi DOM cập nhật nhưng trước paint**, đồng bộ → dùng khi cần đo DOM (kích thước, vị trí tooltip) rồi set lại để tránh nhấp nháy.
- `useLayoutEffect` chặn paint nên lạm dụng làm chậm UI; trên server nó không chạy.

**Hỏi xoáy tiếp:** "Còn `useInsertionEffect`?" → Dành cho thư viện CSS-in-JS chèn style trước layout effect; code ứng dụng gần như không dùng.

### 25. Những trường hợp nào **không nên** dùng `useEffect`?
`Middle` · nguồn: [top-reactjs #42](../sources/top-reactjs-interview-questions/README.md#what-are-some-react-anti-patterns), bổ sung

**Ý trả lời:**
- **Derived state**: `fullName = first + ' ' + last` tính thẳng trong render, không `useEffect` + `setFullName`.
- **Xử lý theo sự kiện người dùng** (submit, click): đặt trong event handler, không "set cờ rồi effect bắt cờ".
- **Reset state khi prop đổi**: dùng `key`, không effect.
- **Tính toán nặng**: `useMemo` thay vì effect + state.
- Effect chỉ dành cho đồng bộ với bên ngoài; dùng sai sẽ gây render 2 lần và chuỗi effect khó debug.

**Hỏi xoáy tiếp:** "Fetch data trong useEffect có sai không?" → Không sai nhưng phải tự lo race condition, cache, loading/error; thực tế nên dùng React Query hoặc data layer của framework.

### 26. `useReducer` là gì? Khi nào chọn nó thay `useState`?
`Middle` · nguồn: [top-reactjs #17](../sources/top-reactjs-interview-questions/README.md#what-is-the-usereducer-hook-in-react-and-when-should-it-be-used)

**Ý trả lời:**
- `const [state, dispatch] = useReducer(reducer, initial)`; reducer là hàm thuần `(state, action) => newState`.
- Chọn khi state có nhiều trường liên quan, nhiều kiểu cập nhật, hoặc state tiếp theo phụ thuộc state trước theo logic phức tạp (wizard, giỏ hàng, state machine nhỏ).
- Ưu điểm: gom logic cập nhật một chỗ, dễ unit test reducer, `dispatch` ổn định nên truyền xuống con không cần `useCallback`.

**Hỏi xoáy tiếp:** "`useReducer` + Context có thay được Redux không?" → Cho app vừa và nhỏ thì được; nhưng thiếu selector nên mọi consumer re-render khi state đổi, thiếu devtools/middleware — app lớn nên dùng Zustand/Redux Toolkit.

### 27. Custom hook là gì? Thiết kế một custom hook tốt thế nào?
`Middle` · nguồn: [fullstack-interviews câu 20](../sources/fullstack-interviews/frontend/react/README.md)

**Ý trả lời:**
- Là hàm bắt đầu bằng `use`, gọi các hook khác để đóng gói **logic có state** tái sử dụng (`useDebounce`, `useMediaQuery`, `useOrders`).
- Mỗi component gọi hook có **state riêng**, hook không chia sẻ state giữa các component (muốn chia sẻ thì dùng context/store).
- Thiết kế tốt: một trách nhiệm, API rõ (trả object hoặc tuple), trả về giá trị/hàm ổn định, có cleanup, test được bằng `renderHook`.

```jsx
function useDebounce(value, ms = 300) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}
```

**Hỏi xoáy tiếp:** "Hàm tiện ích không gọi hook nào có nên đặt tên `useX`?" → Không, chỉ đặt `use` khi bên trong thật sự dùng hook; nếu không thì là hàm thường.

### 28. Context có những bẫy gì và tối ưu thế nào?
`Middle` · nguồn: [top-reactjs #8](../sources/top-reactjs-interview-questions/README.md#what-are-some-pitfalls-about-using-context-in-react), [top-reactjs #32](../sources/top-reactjs-interview-questions/README.md#how-would-you-optimize-the-performance-of-react-contexts-to-reduce-rerenders), [reactjs-interview-questions #330](../sources/reactjs-interview-questions/README.md#does-reactmemo-prevent-context-consumers-from-re-rendering)

**Ý trả lời:**
- Khi `value` đổi tham chiếu, **mọi** consumer re-render, `React.memo` không chặn được.
- Bẫy hay gặp: `value={{ user, setUser }}` tạo object mới mỗi render của Provider → consumer re-render liên tục.
- Tối ưu: `useMemo` cho value; **tách context** theo tần suất đổi (state context riêng, dispatch context riêng); đặt Provider thấp nhất có thể.
- Context không có selector; state đổi nhiều, nhiều consumer → chuyển sang Zustand/Redux (subscribe theo selector).
- React 19: có thể viết `<ThemeContext value={...}>` thay cho `<ThemeContext.Provider>` (cách cũ vẫn chạy).

**Hỏi xoáy tiếp:** "Context có phải công cụ quản lý state không?" → Không, nó là cơ chế **truyền** dữ liệu xuống cây; state vẫn nằm ở `useState`/`useReducer` của Provider.

### 29. Làm sao reset state của một component?
`Middle` · nguồn: [top-reactjs #22](../sources/top-reactjs-interview-questions/README.md#how-do-you-reset-a-components-state-in-react)

**Ý trả lời:**
- React giữ state theo **vị trí trong cây + type**. Cùng vị trí, cùng type → giữ state.
- Đổi `key` thì React coi là component mới → unmount cũ, mount mới, state reset.
- Ví dụ: `<ProfileForm key={userId} />` — chuyển user là form sạch.
- Ngược lại: muốn ẩn mà giữ state thì đừng unmount (ẩn bằng CSS, hoặc `<Activity mode="hidden">` ở các bản React mới).

**Hỏi xoáy tiếp:** "Khai báo component bên trong component khác có vấn đề gì?" → Mỗi lần render cha tạo ra type mới → con bị unmount/mount lại, mất state và focus; luôn khai báo component ở top-level module.

### 30. Error Boundary là gì? Bắt được lỗi gì, không bắt được lỗi gì?
`Middle` · nguồn: [fullstack-interviews câu 14](../sources/fullstack-interviews/frontend/react/README.md), [top-reactjs #24](../sources/top-reactjs-interview-questions/README.md#what-are-error-boundaries-in-react-for)

**Ý trả lời:**
- Component bắt lỗi xảy ra khi **render**, trong lifecycle/hook của cây con, rồi hiển thị fallback thay vì trắng cả trang.
- Không bắt: lỗi trong **event handler**, code async (`setTimeout`, promise ngoài render), lỗi của chính boundary, SSR.
- Vẫn chỉ viết được bằng **class** (`getDerivedStateFromError`, `componentDidCatch`) — chưa có hook; thực tế dùng thư viện `react-error-boundary`.
- Đặt nhiều boundary theo vùng (widget, route) để lỗi một phần không sập cả app; React 19 có thêm `onCaughtError`/`onUncaughtError` ở `createRoot` để log tập trung.

**Hỏi xoáy tiếp:** "Lỗi trong onClick thì xử lý sao?" → `try/catch` trong handler rồi set state lỗi; hoặc `showBoundary(error)` của `react-error-boundary` để đẩy vào boundary.

### 31. Fetch data trong React có những bẫy gì?
`Middle` · nguồn: [top-reactjs #36](../sources/top-reactjs-interview-questions/README.md#how-do-you-handle-asynchronous-data-loading-in-react-applications), [top-reactjs #40](../sources/top-reactjs-interview-questions/README.md#what-are-some-common-pitfalls-when-doing-data-fetching-in-react), [fullstack-interviews câu 39](../sources/fullstack-interviews/frontend/react/README.md)

**Ý trả lời:**
- **Race condition**: gõ search nhanh, response cũ về sau ghi đè response mới → hủy bằng `AbortController` hoặc cờ `ignore` trong cleanup.
- **Waterfall**: cha fetch xong con mới fetch → fetch song song hoặc đưa lên route/loader.
- Thiếu xử lý loading/error/empty, không cache nên mỗi lần mount gọi lại, gọi trùng request.
- Deps sai gây vòng lặp fetch vô hạn.

```jsx
useEffect(() => {
  const ctrl = new AbortController();
  fetch(`/api/search?q=${q}`, { signal: ctrl.signal })
    .then(r => r.json()).then(setData).catch(() => {});
  return () => ctrl.abort();
}, [q]);
```

**Hỏi xoáy tiếp:** "Chỉ catch rỗng như trên có ổn không?" → Không ổn ở production; phải phân biệt `AbortError` (bỏ qua) với lỗi thật (set state error, log).

### 32. React Query (TanStack Query) giải quyết vấn đề gì? Giải thích `staleTime` và `gcTime`.
`Middle` · nguồn: bổ sung

**Ý trả lời:**
- Tách **server state** (dữ liệu từ API: cần cache, đồng bộ, refetch) khỏi **client state** (UI: modal mở, filter). React Query lo server state: cache theo `queryKey`, dedupe request, retry, refetch khi focus, pagination.
- `staleTime`: bao lâu dữ liệu được coi là "tươi" → trong khoảng đó không refetch. Mặc định `0`.
- `gcTime` (v4 trở về trước tên `cacheTime`): query không còn ai dùng thì giữ trong cache bao lâu trước khi xóa, mặc định 5 phút.
- Sau mutation: `invalidateQueries({ queryKey: ['orders'] })` hoặc `setQueryData` để cập nhật cache.
- v5: `isPending` = chưa có data; `isFetching` = đang gọi mạng (kể cả refetch nền).

**Hỏi xoáy tiếp:** "`queryKey` thiết kế thế nào?" → Đưa mọi tham số ảnh hưởng kết quả vào key (`['orders', { page, status }]`), thường gom vào query key factory để invalidate theo prefix.

### 33. Bạn xây form phức tạp thế nào? (React Hook Form + Zod)
`Middle` · nguồn: bổ sung

**Ý trả lời:**
- React Hook Form quản lý field bằng ref (uncontrolled) → gõ phím không re-render cả form, phù hợp form lớn.
- Zod định nghĩa schema một lần: vừa validate (`zodResolver(schema)`) vừa suy ra type (`z.infer<typeof schema>`); có thể dùng chung schema với backend.
- Component UI controlled (Select, DatePicker) bọc bằng `Controller`; mảng field động dùng `useFieldArray`.
- Validate phía client chỉ để UX; server **luôn** validate lại.

**Hỏi xoáy tiếp:** "`watch` có hại gì về performance?" → `watch()` ở root làm cả form re-render mỗi lần gõ; dùng `useWatch({ name })` trong component con để cô lập re-render.

### 34. Actions trong React 19 là gì? `useActionState` và `useFormStatus` dùng thế nào?
`Middle` · nguồn: [reactjs-interview-questions #321](../sources/reactjs-interview-questions/README.md#what-are-the-key-features-introduced-in-react-19), [reactjs-interview-questions #324](../sources/reactjs-interview-questions/README.md#what-are-useformstate-and-useformstatus-hooks)

**Ý trả lời:**
- **Action** = hàm async chạy trong transition; React tự quản lý pending, lỗi, thứ tự. Có thể truyền thẳng vào `<form action={fn}>`, fn nhận `FormData`, form tự reset khi thành công.
- `useActionState(action, initialState)` (import từ `react`, tên cũ thời canary là `useFormState`) trả về `[state, formAction, isPending]`; action nhận `(prevState, formData)`.
- `useFormStatus()` (từ `react-dom`) trả `{ pending, data, ... }` của form cha; **chỉ chạy trong component con nằm bên trong `<form>`**, ví dụ nút Submit.

```jsx
const [error, submit, isPending] = useActionState(async (prev, fd) => {
  const res = await saveName(fd.get('name'));
  return res.ok ? null : res.message;
}, null);
// <form action={submit}>...<button disabled={isPending}>Lưu</button></form>
```

**Hỏi xoáy tiếp:** "Có còn cần `useState` cho loading/error không?" → Với form dùng Action thì không, `isPending` và state trả về đã thay; với case phức tạp (cache, retry) vẫn dùng React Query mutation.

### 35. `useOptimistic` dùng để làm gì?
`Middle` · nguồn: [reactjs-interview-questions #325](../sources/reactjs-interview-questions/README.md#what-is-the-useoptimistic-hook)

**Ý trả lời:**
- Hiển thị kết quả "giả định thành công" ngay lập tức trong khi request đang chạy (like, gửi tin nhắn).
- `const [optimistic, addOptimistic] = useOptimistic(state, (cur, next) => ...)`.
- `addOptimistic` phải gọi **bên trong Action hoặc `startTransition`**; khi action kết thúc, giá trị tự quay về `state` thật (thành công thì state thật đã cập nhật, lỗi thì tự rollback).
- Nên kèm thông báo lỗi khi rollback để người dùng biết.

**Hỏi xoáy tiếp:** "React Query làm optimistic update thế nào?" → Trong `onMutate`: `cancelQueries`, lưu snapshot, `setQueryData`; `onError` khôi phục snapshot; `onSettled` invalidate.

### 36. Hook `use()` trong React 19 là gì?
`Middle` · nguồn: [reactjs-interview-questions #322](../sources/reactjs-interview-questions/README.md#what-is-the-use-hook-in-react-19)

**Ý trả lời:**
- `use(resource)` đọc giá trị từ **Promise** hoặc **Context** ngay trong render.
- Với Promise: chưa resolve thì component **suspend** (hiện fallback của `<Suspense>` gần nhất); reject thì lỗi đẩy lên Error Boundary.
- Khác các hook khác: gọi được trong `if`/vòng lặp, nhưng không trong `try/catch`.
- Promise phải **ổn định** (tạo ở Server Component, loader, hoặc cache) — tạo promise mới trong mỗi lần render client sẽ suspend mãi.

**Hỏi xoáy tiếp:** "`use(Context)` khác `useContext` gì?" → Giống chức năng, nhưng `use` gọi được sau `return` sớm hoặc trong điều kiện.

### 37. Ref trong React 19: còn cần `forwardRef` không? `useImperativeHandle` dùng khi nào?
`Middle` · nguồn: [top-reactjs #21](../sources/top-reactjs-interview-questions/README.md#what-is-forwardref-in-react-used-for)

**Ý trả lời:**
- React 19: function component nhận `ref` như **một prop bình thường** (`function Input({ ref, ...props })`) → code mới không cần `forwardRef`; `forwardRef` vẫn chạy nhưng dự kiến bị deprecate.
- Ref callback có thể `return` hàm cleanup (chạy khi element bị gỡ).
- `useImperativeHandle(ref, () => ({ focus, reset }))` để chỉ lộ ra một API giới hạn thay vì cả DOM node — dùng cho component thư viện (input, modal); hạn chế vì đi ngược luồng declarative.

**Hỏi xoáy tiếp:** "Khi nào nên dùng ref thay vì props/state?" → Khi cần thao tác imperative với DOM: focus, scroll, đo kích thước, play video, tích hợp thư viện ngoài.

### 38. Bạn test React app thế nào?
`Middle` · nguồn: [top-reactjs #25](../sources/top-reactjs-interview-questions/README.md#how-do-you-test-react-applications)

**Ý trả lời:**
- **Unit/Component**: Vitest hoặc Jest + React Testing Library; test theo **hành vi người dùng** (`getByRole`, `userEvent.click`), không test chi tiết implementation (state nội bộ).
- Mock API bằng **MSW** ở tầng network thay vì mock từng hàm fetch.
- Custom hook: `renderHook`; reducer/hàm thuần: unit test thường.
- **E2E**: Playwright/Cypress cho luồng chính (login, checkout).
- Query bất đồng bộ dùng `findBy...`/`waitFor`; bọc `QueryClientProvider` riêng cho mỗi test (tắt retry).

**Hỏi xoáy tiếp:** "Vì sao ưu tiên `getByRole` thay vì `getByTestId`?" → Gần cách người dùng và screen reader tìm phần tử, đồng thời kiểm tra luôn accessibility; `testId` chỉ là phương án cuối.

### 39. Code splitting và `React.lazy` hoạt động thế nào?
`Middle` · nguồn: [top-reactjs #31](../sources/top-reactjs-interview-questions/README.md#what-is-code-splitting-in-a-react-application), [reactjs-interview-questions #29](../sources/reactjs-interview-questions/README.md#does-the-lazy-function-support-named-exports)

**Ý trả lời:**
- Chia bundle thành nhiều chunk, chỉ tải khi cần → giảm JS tải lần đầu, cải thiện thời gian tải trang.
- `const Chart = lazy(() => import('./Chart'))` + bọc `<Suspense fallback={<Spinner/>}>`.
- Nên split theo **route** và component nặng ít dùng (editor, chart, modal lớn).
- `lazy` cần default export; named export thì map lại: `import('./x').then(m => ({ default: m.Chart }))`.

**Hỏi xoáy tiếp:** "Lazy load gây chờ khi click, xử lý sao?" → Prefetch chunk khi hover/idle (gọi trước `import()`), và bọc lỗi tải chunk bằng Error Boundary (deploy mới làm chunk cũ 404).

### 40. HOC, render props và custom hooks khác nhau thế nào? Composition pattern là gì?
`Middle` · nguồn: [fullstack-interviews câu 26](../sources/fullstack-interviews/frontend/react/README.md), [top-reactjs #33](../sources/top-reactjs-interview-questions/README.md#what-are-higher-order-components-in-react), [top-reactjs #41](../sources/top-reactjs-interview-questions/README.md#what-are-render-props-in-react-and-what-are-they-for), [top-reactjs #44](../sources/top-reactjs-interview-questions/README.md#explain-the-composition-pattern-in-react)

**Ý trả lời:**
- **HOC**: hàm nhận component, trả component mới (`withAuth(Page)`); nhược điểm: wrapper hell, đụng tên props, khó type.
- **Render props**: truyền hàm để con quyết định render (`<DataTable render={row => ...}/>`); linh hoạt nhưng lồng nhau khó đọc.
- **Custom hooks** thay phần lớn hai pattern trên cho việc tái sử dụng logic; HOC vẫn hợp cho wrapper cắt ngang (auth guard, error boundary).
- **Composition**: ghép component qua `children`/slot props và compound components (`<Tabs><Tabs.List/>...`) thay vì kế thừa hay boolean props tràn lan.

**Hỏi xoáy tiếp:** "TanStack Table là kiểu pattern gì?" → Headless UI: hook (`useReactTable`) trả logic + state, mình tự render markup — một dạng composition qua hooks.

## Senior (10)

### 41. Reconciliation và React Fiber hoạt động thế nào?
`Senior` · nguồn: [top-reactjs #47](../sources/top-reactjs-interview-questions/README.md#what-is-react-fiber-and-how-is-it-an-improvement-over-the-previous-approach), [top-reactjs #48](../sources/top-reactjs-interview-questions/README.md#what-is-reconciliation-in-react)

**Ý trả lời:**
- Reconciliation là quá trình so cây cũ/mới bằng heuristic O(n): khác **type** → hủy cả cây con dựng lại; cùng type → cập nhật props; list → khớp theo `key`.
- **Fiber** là kiến trúc nội bộ: mỗi component là một "fiber" (đơn vị công việc). Render chia thành 2 pha: **render phase** (tính toán, có thể tạm dừng, bỏ, làm lại) và **commit phase** (ghi DOM, đồng bộ, không ngắt).
- Nhờ vậy React có **lanes/priority**: cập nhật gõ phím ưu tiên hơn render list nặng, làm nền cho concurrent rendering, Suspense, transition.
- Hệ quả: render phải **pure** vì có thể bị gọi nhiều lần; side effect chỉ trong effect/handler.

**Hỏi xoáy tiếp:** "Vì sao render phase có thể chạy nhiều lần mà commit không?" → Render chỉ tạo bản nháp trong bộ nhớ nên bỏ được; commit đã chạm DOM thật nên phải nguyên tử để UI không ở trạng thái nửa vời.

### 42. Concurrent rendering là gì? `useTransition` và `useDeferredValue` khác nhau thế nào?
`Senior` · nguồn: [reactjs-interview-questions #230](../sources/reactjs-interview-questions/README.md#explain-concurrent-rendering-with-an-example), [reactjs-interview-questions #312](../sources/reactjs-interview-questions/README.md#what-is-the-usetransition-hook-and-how-does-it-differ-from-usedeferredvalue)

**Ý trả lời:**
- Concurrent rendering: React có thể chuẩn bị nhiều phiên bản UI, **ngắt** render ít ưu tiên khi có tương tác khẩn cấp, giữ UI cũ hiển thị thay vì hiện fallback.
- `useTransition`: mình **sở hữu chỗ gọi setter** → `startTransition(() => setTab(next))`, có `isPending`. React 19 cho phép hàm async trong transition (đây chính là Action).
- `useDeferredValue(value)`: mình **chỉ nhận giá trị** (prop) → tạo bản "trễ" của nó để render phần nặng sau.
- Không thay được debounce cho network: nó giảm chi phí render, không giảm số request; và không giúp gì nếu một component đơn lẻ render chậm đồng bộ.

```jsx
const deferredQ = useDeferredValue(q);
const isStale = q !== deferredQ;
<ResultList q={deferredQ} style={{ opacity: isStale ? 0.5 : 1 }} />
```

**Hỏi xoáy tiếp:** "Input controlled đặt trong transition được không?" → Không nên; giá trị input phải cập nhật khẩn cấp, chỉ phần kết quả nặng mới cho vào transition.

### 43. SSR, hydration và streaming với Suspense hoạt động thế nào? Hydration mismatch là gì?
`Senior` · nguồn: [top-reactjs #26](../sources/top-reactjs-interview-questions/README.md#explain-what-react-hydration-is), [top-reactjs #37](../sources/top-reactjs-interview-questions/README.md#explain-server-side-rendering-of-react-applications-and-its-benefits), [top-reactjs #49](../sources/top-reactjs-interview-questions/README.md#what-is-react-suspense-and-what-does-it-enable), [reactjs-interview-questions #327](../sources/reactjs-interview-questions/README.md#what-is-streaming-ssr-and-how-does-react-18-improve-it)

**Ý trả lời:**
- SSR: server render HTML → người dùng thấy nội dung sớm, tốt cho SEO. **Hydration**: client chạy lại React trên HTML có sẵn để gắn event và state (`hydrateRoot`).
- **Streaming** (`renderToPipeableStream`/`renderToReadableStream`): gửi HTML theo từng phần; vùng bọc `<Suspense>` chưa có data gửi fallback trước, có data thì stream tiếp. **Selective hydration**: hydrate từng vùng, ưu tiên vùng người dùng đang tương tác.
- **Hydration mismatch**: HTML server khác kết quả render client đầu tiên — do `Date.now()`, `Math.random()`, `window`/`localStorage` trong render, locale/timezone khác, HTML không hợp lệ (`<div>` trong `<p>`). Hậu quả: cảnh báo, React render lại vùng đó ở client, mất lợi ích SSR.
- Sửa: chỉ đọc giá trị browser trong `useEffect`, truyền dữ liệu từ server xuống, `suppressHydrationWarning` chỉ cho text không tránh được (timestamp).

**Hỏi xoáy tiếp:** "TTFB, FCP, TTI thay đổi thế nào khi bật SSR?" → FCP/LCP tốt hơn, TTFB có thể tăng vì server phải render, và có khoảng "nhìn thấy nhưng chưa click được" cho tới khi hydrate xong.

### 44. React Server Components (RSC) là gì về mặt khái niệm? Khác SSR ra sao?
`Senior` · nguồn: [reactjs-interview-questions #239](../sources/reactjs-interview-questions/README.md#what-are-react-server-components), [reactjs-interview-questions #269](../sources/reactjs-interview-questions/README.md#when-to-use-client-and-server-components)

**Ý trả lời:**
- RSC là component **chỉ chạy trên server** (lúc build hoặc request): truy cập DB/secret trực tiếp, `async/await` ngay trong component, và **code của nó không gửi xuống bundle client**.
- Client Component (`'use client'`) mới có state, effect, event handler. Server Component có thể render Client Component và truyền props **serializable**; ranh giới là chỗ quyết định bundle.
- Khác SSR: SSR render *mọi* component thành HTML rồi vẫn gửi toàn bộ JS để hydrate; RSC tạo ra payload đặc biệt, phần server không bao giờ hydrate. Hai thứ thường được dùng cùng nhau.
- Cần framework hỗ trợ (Next.js App Router…); `'use server'` (Server Functions) là cơ chế để client gọi hàm trên server.

**Hỏi xoáy tiếp:** "Trade-off của RSC?" → Giảm JS và gần data hơn, nhưng mô hình tư duy phức tạp (ranh giới server/client, serialization, cache), debug khó hơn, phụ thuộc framework.

### 45. Bạn profile và tối ưu performance một màn hình React chậm thế nào?
`Senior` · nguồn: [top-reactjs #28](../sources/top-reactjs-interview-questions/README.md#how-do-you-debug-react-applications), [fullstack-interviews câu 24](../sources/fullstack-interviews/frontend/react/README.md)

**Ý trả lời:**
- **Đo trước, sửa sau**: build production (dev chậm hơn nhiều), React DevTools Profiler xem component nào render lâu/nhiều lần và vì sao; Chrome Performance tab xem long task, layout thrashing; Web Vitals (INP, LCP) ngoài thực tế.
- Phân loại nguyên nhân: render thừa (state đặt quá cao, context value không ổn định) → colocate state, tách component, `memo`; render nặng (list lớn, tính toán) → virtualization, `useMemo`, transition; JS tải nhiều → code splitting; network → cache, prefetch, tránh waterfall.
- Đo lại sau mỗi thay đổi, giữ con số trước/sau để chứng minh.

**Hỏi xoáy tiếp:** "Một case cụ thể bạn từng tối ưu?" → Nên chuẩn bị một câu chuyện có số liệu, ví dụ: bảng 5.000 dòng TanStack Table gõ filter bị lag → thêm virtualization + `useDeferredValue`, INP giảm rõ rệt.

### 46. Render list rất lớn (10.000+ dòng) thế nào? Virtualization có trade-off gì?
`Senior` · nguồn: bổ sung

**Ý trả lời:**
- **Virtualization (windowing)**: chỉ render các dòng trong viewport + overscan, dùng spacer giữ chiều cao scroll — TanStack Virtual, react-window.
- Giảm số DOM node từ hàng chục nghìn xuống vài chục → mount nhanh, scroll mượt, ít bộ nhớ.
- Trade-off: Ctrl+F của browser không tìm được dòng chưa render; khó với chiều cao động (phải đo); accessibility (screen reader, `aria-rowcount`); sticky header/keyboard navigation phức tạp hơn.
- Phương án khác: pagination hoặc infinite query phía server, giảm dữ liệu trước khi nghĩ tới render.

**Hỏi xoáy tiếp:** "Đã virtualize mà vẫn lag khi scroll?" → Kiểm tra row component nặng hoặc re-render cả list mỗi lần scroll: `memo` row, key ổn định, tránh tạo props mới, tránh đo layout đồng bộ trong mỗi row.

### 47. Bạn chọn chiến lược quản lý state cho app lớn thế nào (local, Context, Zustand, React Query, URL)?
`Senior` · nguồn: [top-reactjs #43](../sources/top-reactjs-interview-questions/README.md#how-do-you-decide-between-using-react-state-context-and-external-state-managers), [fullstack-interviews câu 35](../sources/fullstack-interviews/frontend/react/README.md)

**Ý trả lời:**
- Phân loại state trước rồi mới chọn công cụ:
  - **Server state** → React Query (cache, sync, invalidate), không copy vào store.
  - **URL state** (filter, page, tab) → query string, để share link và back/forward đúng.
  - **Form state** → React Hook Form.
  - **Local UI state** → `useState` đặt gần nơi dùng.
  - **Global client state** (auth info, cart, preferences) → Zustand với selector, hoặc Redux Toolkit khi team lớn cần quy ước chặt và devtools.
- Context chỉ cho dependency ít đổi (theme, locale, DI các service).
- Sai lầm phổ biến: nhét response API vào Redux/Zustand → tự viết lại cache, loading, stale.

**Hỏi xoáy tiếp:** "Vì sao Zustand ít re-render hơn Context?" → Component subscribe qua selector (`useStore(s => s.count)`) và chỉ re-render khi phần được chọn đổi; Context thì báo cho mọi consumer.

### 48. React Compiler là gì? Nó thay đổi cách viết `memo`/`useMemo`/`useCallback` ra sao?
`Senior` · nguồn: [reactjs-interview-questions #326](../sources/reactjs-interview-questions/README.md#what-is-the-react-compiler-react-forget)

**Ý trả lời:**
- Là plugin build (Babel/SWC) phân tích component và **tự chèn memoization** ở mức chi tiết: giá trị, JSX, callback chỉ tính lại khi input đổi.
- Hệ quả: phần lớn `useMemo`/`useCallback`/`memo` thủ công không còn cần thiết với code mới.
- Điều kiện: code phải tuân **Rules of React** (render pure, không mutate props/state, hooks đúng quy tắc); component vi phạm sẽ bị compiler bỏ qua — dùng ESLint plugin của React để phát hiện.
- Khi áp dụng codebase cũ: bật dần theo thư mục, giữ memo cũ, đo lại bằng Profiler; vẫn cần `useMemo` khi tham chiếu ổn định là yêu cầu ngữ nghĩa (ví dụ deps của effect gọi API) nếu chưa bật compiler.

**Hỏi xoáy tiếp:** "Có compiler rồi thì còn cần hiểu re-render không?" → Có; compiler không sửa được state đặt sai chỗ, context quá to, list không virtualize hay lỗi kiến trúc dữ liệu.

### 49. `useSyncExternalStore` là gì? "Tearing" là gì?
`Senior` · nguồn: [reactjs-interview-questions #313](../sources/reactjs-interview-questions/README.md#what-is-the-usesyncexternalstore-hook)

**Ý trả lời:**
- Hook để subscribe **store bên ngoài React** (Zustand, Redux, `window.matchMedia`, `navigator.onLine`) an toàn với concurrent rendering: `useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot?)`.
- **Tearing**: khi render bị ngắt, store ngoài đổi giữa chừng → các component trong cùng một lần render đọc giá trị khác nhau, UI không nhất quán. Hook này buộc React đọc snapshot nhất quán.
- `getSnapshot` phải trả cùng tham chiếu nếu dữ liệu không đổi, nếu không sẽ render vô hạn.
- Thường dùng gián tiếp (Zustand, React Redux đã dùng bên trong); tự viết khi tích hợp browser API hoặc thư viện ngoài.

**Hỏi xoáy tiếp:** "Sao không dùng `useEffect` + `useState` để subscribe?" → Có khoảng trễ một lần render với giá trị cũ, dễ tearing trong concurrent mode và không có snapshot cho SSR.

### 50. Những failure mode nào bạn từng gặp/đề phòng trong React app production?
`Senior` · nguồn: [top-reactjs #42](../sources/top-reactjs-interview-questions/README.md#what-are-some-react-anti-patterns), bổ sung

**Ý trả lời:**
- **Render loop vô hạn**: `setState` trong render hoặc effect có deps là object tạo mới → "Maximum update depth exceeded". Phòng: ESLint hooks, deps nguyên thủy.
- **Memory leak**: subscription/interval/listener không cleanup, closure giữ dữ liệu lớn → heap tăng dần khi chuyển trang. Kiểm tra bằng Memory tab (heap snapshot).
- **Trắng trang** do một lỗi render: thiếu Error Boundary theo vùng, lỗi tải chunk sau deploy. Phòng: boundary cho route/widget, log lỗi về Sentry qua `onUncaughtError`.
- **Dữ liệu sai/cũ**: race condition khi fetch, cache không invalidate sau mutation, optimistic update không rollback.
- **Hydration mismatch** và **bundle phình** (import cả thư viện): theo dõi bundle analyzer, Web Vitals thực tế.

**Hỏi xoáy tiếp:** "Bạn giám sát lỗi frontend production thế nào?" → Error tracking (Sentry) có source map + release tag, Web Vitals (INP/LCP) gửi về analytics, kèm user/route context để tái hiện lỗi.
