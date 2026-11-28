# NestJS — Câu hỏi phỏng vấn (50 câu)

> Cách dùng: đọc câu hỏi, tự nói thành tiếng câu trả lời trong 30–60 giây, rồi mới mở "Ý trả lời" để đối chiếu. Luyện thêm phần "Hỏi xoáy tiếp" vì interviewer Việt Nam rất hay hỏi dồn. Nội dung đúng cho NestJS v10/v11.

| Cấp độ | Số câu | Trọng tâm |
| --- | --- | --- |
| [Junior](#junior-20) | 1–20 | Khái niệm: module, controller, provider, DI, DTO, các building block |
| [Middle](#middle-20) | 21–40 | Cơ chế & thực chiến: request lifecycle, ValidationPipe, scopes, JWT, RBAC, Prisma, testing |
| [Senior](#senior-10) | 41–50 | Kiến trúc, trade-off, scale, microservices, performance, failure modes |

Nguồn chính: [NestJS-Interview-Questions-And-Answers](../sources/NestJS-Interview-Questions-And-Answers/README.md) (viết lại bằng lời của mình) + docs chính thức https://docs.nestjs.com/ cho các câu "bổ sung".

---

## Junior (20)

### 1. NestJS là gì? Vì sao chọn NestJS thay vì Express thuần?
`Junior` · nguồn: [README #1–2 What is Nestjs? / Who developed NestJS?](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-is-nestjs)

**Ý trả lời:**
- NestJS là framework Node.js phía server, viết bằng TypeScript, chạy trên một HTTP adapter (mặc định Express, có thể đổi sang Fastify).
- Express chỉ cho router + middleware, không ép cấu trúc; Nest mang kiến trúc có quy ước (module, controller, provider) lấy cảm hứng từ Angular.
- Có sẵn DI container, decorator, guard/pipe/interceptor/filter, tích hợp sẵn testing, Swagger, microservices, WebSocket, GraphQL.
- Lợi ích thực tế: team đông người vẫn code cùng một kiểu, dễ test, dễ tách module khi dự án lớn.

**Hỏi xoáy tiếp:** Nest có chậm hơn Express không? → Có overhead nhỏ do lớp abstraction và DI lúc bootstrap, nhưng ở runtime chủ yếu vẫn là Express/Fastify; cần nhanh hơn thì đổi sang `FastifyAdapter`.

### 2. Các thành phần chính của một ứng dụng NestJS là gì?
`Junior` · nguồn: [README #7 What are the main components of a NestJS application?](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-are-the-main-components-of-a-nestjs-application)

**Ý trả lời:**
- **Module**: gom nhóm tính năng, khai báo controller/provider nào thuộc về nó.
- **Controller**: nhận request, định tuyến, trả response — không chứa business logic.
- **Provider** (service, repository, factory...): chứa logic, được DI container tạo và inject.
- Các "enhancer" chạy quanh handler: middleware, guard, pipe, interceptor, exception filter.

**Hỏi xoáy tiếp:** Ứng dụng tối thiểu cần gì? → Một root module (`AppModule`) và `NestFactory.create(AppModule)` trong `main.ts`; controller/provider là tùy chọn.

### 3. Module trong NestJS hoạt động thế nào? `imports`, `exports`, `providers` khác nhau ra sao?
`Junior` · nguồn: [README #47 Explain the various Modules in NestJS?](../sources/NestJS-Interview-Questions-And-Answers/README.md#explain-the-various-modules-in-nestjs)

**Ý trả lời:**
- `providers`: các provider được tạo trong module này (mặc định chỉ dùng nội bộ module — được đóng gói).
- `exports`: tập con provider cho phép module khác dùng.
- `imports`: kéo các module khác vào để dùng provider mà chúng export.
- `controllers`: controller thuộc module. Module mặc định là singleton → import ở nhiều nơi vẫn dùng chung một instance provider.
- `@Global()` làm module có mặt ở mọi nơi không cần import — chỉ nên dùng cho thứ thật sự dùng chung (config, prisma).

**Hỏi xoáy tiếp:** Lỗi "Nest can't resolve dependencies of X" thường do đâu? → Provider chưa khai báo trong `providers`, hoặc module chứa nó chưa `exports`, hoặc module dùng chưa `imports`; ngoài ra có thể là circular import.

### 4. Khai báo controller và lấy dữ liệu request như thế nào?
`Junior` · nguồn: [README #8–11 controller, decorators, route params, @Body()](../sources/NestJS-Interview-Questions-And-Answers/README.md#how-to-declare-a-class-as-a-controller-in-nestjs)

**Ý trả lời:**
- `@Controller('users')` đặt prefix route; method dùng `@Get()`, `@Post()`, `@Patch(':id')`, `@Delete(':id')`...
- Lấy dữ liệu: `@Param('id')`, `@Query()`, `@Body()`, `@Headers()`, `@Req()`.
- Trả về object/Promise/Observable → Nest tự serialize JSON, status mặc định 200 (POST là 201); đổi bằng `@HttpCode()`.

```ts
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) { return this.users.findOne(id); }
}
```

**Hỏi xoáy tiếp:** Dùng `@Res()` có vấn đề gì? → Bạn phải tự gửi response, mất cơ chế chuẩn (interceptor map response, serialization); nếu chỉ cần set header/cookie thì dùng `@Res({ passthrough: true })`.

### 5. Provider là gì? Service khác provider thế nào?
`Junior` · nguồn: [README #29 Provider vs Services](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-is-the-difference-between-provider-and-services-in-nestjs-can-we-have-a-provider-without-an-injectable-decorator-give-examples.)

**Ý trả lời:**
- Provider là bất cứ thứ gì DI container có thể tạo và inject: class, giá trị, factory, alias.
- Service chỉ là một loại provider phổ biến (class `@Injectable()` chứa business logic).
- Provider không bắt buộc là class có `@Injectable()`: `{ provide: 'API_KEY', useValue: '...' }` vẫn là provider.

**Hỏi xoáy tiếp:** Class không có `@Injectable()` có inject được không? → Có thể đăng ký được, nhưng nếu nó có tham số constructor cần inject thì phải có `@Injectable()` để TypeScript phát metadata kiểu tham số.

### 6. Dependency Injection và Inversion of Control là gì? Khác nhau thế nào?
`Junior` · nguồn: [README #16 DI](../sources/NestJS-Interview-Questions-And-Answers/README.md#explain-the-concept-of-dependency-injection-in-nestjs-how-does-it-help-in-building-modular-and-testable-applications), [README #50 DI vs IoC](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-is-the-difference-between-dependency-injection-and-inversion-of-control-ioc)

- **IoC (Inversion of Control)** là nguyên lý kiến trúc: Class không tự `new` hoặc quản lý vòng đời của dependency, việc đó được đảo ngược và ủy thác cho IoC Container quản lý.
- **DI (Dependency Injection)** là một design pattern hiện thực hóa IoC: Dependency (instance/abstraction) được "tiêm" vào class từ bên ngoài (thường qua Constructor Injection).
- **DI vs HOF (Higher-Order Function)**:
  - Cùng chung triết lý IoC (nhận logic/phụ thuộc từ bên ngoài vào để giảm trùng lặp, tăng khả năng tái sử dụng và dễ viết unit test).
  - Khác biệt: HOF thuộc Functional Programming (nhận/trả về hàm), còn DI thuộc OOP (nhận object instance/abstraction vào class qua constructor) và thường có IoC Container tự động build Dependency Graph.
- Trong NestJS, IoC container đọc type của tham số constructor (nhờ `reflect-metadata`), tự resolve cây phụ thuộc, khởi tạo và cache instance theo scope (mặc định là Singleton).
- **Lợi ích**: Loose coupling, dễ thay đổi implementation (theo chữ D trong SOLID), cực kỳ dễ testing (chỉ cần truyền mock provider vào constructor).

**Hỏi xoáy tiếp 1:** Nest biết inject class nào nhờ đâu? → Nhờ `emitDecoratorMetadata` + `reflect-metadata`: TypeScript phát metadata kiểu tham số constructor khi compile, Nest dùng type đó làm token nhận diện.
**Hỏi xoáy tiếp 2:** Trong NestJS, Provider mặc định inject theo scope nào? Nếu 10 controller cùng inject `PrismaService` thì có bao nhiêu instance? → Mặc định là `DEFAULT` (Singleton) cho toàn app. 10 controller cùng inject thì chỉ có **duy nhất 1 instance** được tạo lúc bootstrap và cache lại dùng chung.

### 7. `@Injectable()` khác `@Inject()` thế nào?
`Junior` · nguồn: [README #17 @Injectable() vs @Inject()](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-s-the-difference-between-injectable-and-inject-decorators)

**Ý trả lời:**
- `@Injectable()` đặt trên class: đánh dấu class được container quản lý và có thể nhận dependency.
- `@Inject(TOKEN)` đặt trên tham số constructor/property: chỉ rõ token cần inject khi không suy ra được từ kiểu.
- Dùng `@Inject()` khi token là string/symbol, khi inject interface (interface không tồn tại ở runtime), hoặc với `forwardRef`.

**Hỏi xoáy tiếp:** Tại sao không inject được interface trực tiếp? → Interface bị xóa khi compile sang JS, nên phải dùng token (symbol/string hoặc abstract class) + `@Inject()`.

### 8. DTO là gì? Vì sao DTO nên là class chứ không phải interface?
`Junior` · nguồn: [README #21 DTOs](../sources/NestJS-Interview-Questions-And-Answers/README.md#explain-the-purpose-of-dtos-data-transfer-objects-in-nestjs.)

**Ý trả lời:**
- DTO định nghĩa "hình dạng" dữ liệu đi vào/ra API (vd `CreateUserDto`).
- Dùng class vì class còn tồn tại ở runtime → `ValidationPipe` (class-validator) và Swagger đọc được metadata.
- Gắn validator: `@IsEmail()`, `@IsString()`, `@MinLength(8)`...
- Tách DTO khỏi entity/model DB để không lộ field nội bộ và không bị client ghi đè field nhạy cảm.

**Hỏi xoáy tiếp:** Viết DTO update thế nào cho gọn? → `PartialType(CreateUserDto)` (từ `@nestjs/swagger` hoặc `@nestjs/mapped-types`), ngoài ra có `PickType`, `OmitType`.

### 9. Middleware trong NestJS là gì? Đăng ký thế nào?
`Junior` · nguồn: [README #15 middlewares](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-are-middlewares-in-the-context-of-nestjs)

**Ý trả lời:**
- Hàm chạy đầu tiên trong lifecycle, có `req`, `res`, `next()` — giống middleware Express.
- Dùng cho việc chung: logging, gắn request-id, parse cookie, CORS.
- Class middleware implement `NestMiddleware`, đăng ký trong `configure(consumer)` của module: `consumer.apply(LoggerMiddleware).forRoutes('*')`.
- Middleware toàn cục dạng function: `app.use(fn)` trong `main.ts`.

**Hỏi xoáy tiếp:** Middleware có biết handler nào sẽ chạy không? → Không, nó không có `ExecutionContext`; cần biết handler/metadata thì dùng guard hoặc interceptor.

### 10. Guard là gì? Dùng để làm gì?
`Junior` · nguồn: [README #14 guards](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-are-guards-in-the-context-of-nestjs)

**Ý trả lời:**
- Class implement `CanActivate`, trả `true/false` (hoặc Promise/Observable) quyết định request có được vào handler không.
- Chủ yếu cho authentication/authorization (kiểm JWT, role, permission).
- Có `ExecutionContext` nên biết handler/class đích và đọc được metadata (vd `@Roles()`).
- Gắn bằng `@UseGuards()` ở method/controller, hoặc global.

**Hỏi xoáy tiếp:** Guard trả `false` thì client nhận gì? → Nest ném `ForbiddenException` (403); muốn 401 thì tự `throw new UnauthorizedException()`.

### 11. Pipe là gì? Kể vài built-in pipe.
`Junior` · nguồn: [README #13 pipes](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-are-pipes-in-the-context-of-nestjs)

**Ý trả lời:**
- Pipe chạy ngay trước handler, làm 2 việc: **transformation** (đổi kiểu, vd string → number) và **validation** (sai thì ném exception).
- Built-in: `ValidationPipe`, `ParseIntPipe`, `ParseUUIDPipe`, `ParseBoolPipe`, `ParseArrayPipe`, `ParseEnumPipe`, `DefaultValuePipe`, `ParseFilePipe`.
- Gắn ở tham số (`@Param('id', ParseIntPipe)`), method, controller, hoặc global.

**Hỏi xoáy tiếp:** Pipe ném lỗi thì handler có chạy không? → Không; exception đi thẳng tới exception filter, mặc định trả 400 Bad Request.

### 12. Interceptor là gì? Ví dụ dùng thực tế?
`Junior` · nguồn: [README #12 interceptor](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-is-an-interceptor-in-the-context-of-nestjs)

**Ý trả lời:**
- Class implement `NestInterceptor`, bọc quanh handler theo kiểu AOP: chạy logic trước và sau `next.handle()`.
- `next.handle()` trả về RxJS Observable → dùng `map`, `tap`, `catchError`, `timeout` để biến đổi.
- Ví dụ: đo thời gian xử lý, bọc response thành `{ data, meta }`, cache, timeout, map lỗi.

**Hỏi xoáy tiếp:** Nếu interceptor không gọi `next.handle()`? → Handler không chạy; đây chính là cách `CacheInterceptor` trả kết quả cache mà không gọi handler.

### 13. Xử lý lỗi trong NestJS thế nào? Exception filter là gì?
`Junior` · nguồn: [README #39 How can you handle errors in NestJS?](../sources/NestJS-Interview-Questions-And-Answers/README.md#how-can-you-handle-errors-in-nestjs)

**Ý trả lời:**
- Ném built-in exception: `NotFoundException`, `BadRequestException`, `UnauthorizedException`, `ForbiddenException`, `ConflictException`... (đều kế thừa `HttpException`).
- Lỗi không phải `HttpException` → filter mặc định trả 500 "Internal server error" (không lộ stack).
- Exception filter (`@Catch(...)` + `ExceptionFilter`) cho phép tùy biến format response lỗi, log lỗi, map lỗi DB sang HTTP.

**Hỏi xoáy tiếp:** Map lỗi unique constraint của Prisma (P2002) sang 409 ở đâu? → Viết filter `@Catch(Prisma.PrismaClientKnownRequestError)` và kiểm `code === 'P2002'` để trả `ConflictException`/409.

### 14. File entry của ứng dụng NestJS là gì? `main.ts` làm gì?
`Junior` · nguồn: [README #49 What is the entry file of NestJs application?](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-is-the-entry-file-of-nestjs-application)

**Ý trả lời:**
- `src/main.ts` gọi `NestFactory.create(AppModule)` để dựng DI container và ứng dụng.
- Thường cấu hình global ở đây: `useGlobalPipes`, `enableCors`, `setGlobalPrefix('api')`, Swagger, `enableShutdownHooks()`.
- Cuối cùng `await app.listen(port)`.

**Hỏi xoáy tiếp:** `app.useGlobalPipes()` khác provider `APP_PIPE` thế nào? → `useGlobalPipes(new X())` tạo ngoài DI nên không inject được dependency; `{ provide: APP_PIPE, useClass: X }` trong module thì được DI quản lý.

### 15. Xử lý bất đồng bộ trong NestJS thế nào?
`Junior` · nguồn: [README #22 asynchronous operations](../sources/NestJS-Interview-Questions-And-Answers/README.md#how-can-you-handle-asynchronous-operations-in-nestjs-and-what-is-the-role-of-the-promise-object)

**Ý trả lời:**
- Handler có thể là `async` và trả Promise; Nest tự `await` rồi gửi response.
- Cũng có thể trả RxJS Observable; Nest tự subscribe và lấy giá trị cuối.
- Lỗi trong Promise bị reject → đi tới exception filter như lỗi đồng bộ.
- Tránh chặn event loop bằng việc nặng CPU (hash lớn, xử lý ảnh) — đẩy sang queue/worker thread.

**Hỏi xoáy tiếp:** Quên `await` khi gọi DB trong try/catch thì sao? → Lỗi thoát khỏi try/catch, có thể thành unhandled rejection hoặc trả response sai; nên bật lint `no-floating-promises`.

### 16. Quản lý biến môi trường/config trong NestJS thế nào?
`Junior` · nguồn: [README #43 environment variables](../sources/NestJS-Interview-Questions-And-Answers/README.md#explain-the-concept-of-environment-variables-in-nestjs-and-how-can-they-be-utilized-for-configuration-management)

**Ý trả lời:**
- Dùng `@nestjs/config`: `ConfigModule.forRoot({ isGlobal: true })` đọc `.env`.
- Inject `ConfigService`, dùng `get()` hoặc `getOrThrow()` để fail sớm khi thiếu biến.
- Validate env lúc khởi động bằng `validationSchema` (Joi) hoặc hàm `validate` (class-validator).
- Gom theo namespace với `registerAs('db', () => ({...}))`.

**Hỏi xoáy tiếp:** Có nên commit `.env`? → Không; commit `.env.example`, secret thật để ở secret manager/biến môi trường của CI/K8s.

### 17. Tạo tài liệu API bằng Swagger trong NestJS thế nào?
`Junior` · nguồn: [README #31–32 Swagger, ApiProperty/ApiOperation](../sources/NestJS-Interview-Questions-And-Answers/README.md#how-can-you-generate-api-documentation-using-swagger-in-nestjs-discuss-the-importance-of-documenting-your-api-and-how-it-benefits-developers)

**Ý trả lời:**
- Cài `@nestjs/swagger`, trong `main.ts` dùng `DocumentBuilder` + `SwaggerModule.createDocument()` + `SwaggerModule.setup('docs', app, document)`.
- Mô tả bằng decorator: `@ApiProperty()` trên field DTO, `@ApiOperation()`, `@ApiResponse()`, `@ApiTags()`, `@ApiBearerAuth()`.
- Bật CLI plugin của swagger để tự suy ra `@ApiProperty` từ type TS, đỡ viết lặp.
- Lợi ích: frontend/QA đọc và thử API ngay, có thể generate client.

**Hỏi xoáy tiếp:** Có nên mở Swagger trên production? → Thường tắt hoặc bảo vệ bằng auth, tránh lộ bản đồ API.

### 18. Nest Logger khác `console.log()` thế nào?
`Junior` · nguồn: [README #18 Nest logger vs console.log()](../sources/NestJS-Interview-Questions-And-Answers/README.md#how-does-the-nest-logger-differ-from-the-standard-console-log-and-when-would-you-prefer-one-over-the-other)

**Ý trả lời:**
- `Logger` có level (`log`, `error`, `warn`, `debug`, `verbose`), context (tên class), timestamp, format thống nhất.
- Bật/tắt level theo môi trường; thay bằng logger riêng (pino, winston) qua `app.useLogger()` mà không sửa code gọi.
- `console.log` chỉ in text, khó lọc, không cấu trúc — chỉ hợp debug nhanh lúc dev.

**Hỏi xoáy tiếp:** Production nên log dạng gì? → JSON có cấu trúc (vd `nestjs-pino`), kèm request-id để tra cứu trên ELK/Loki.

### 19. Authentication khác Authorization thế nào? Token dùng ra sao?
`Junior` · nguồn: [README #25 authentication vs authorization with tokens](../sources/NestJS-Interview-Questions-And-Answers/README.md#discuss-how-tokens-are-used-for-authorization-in-an-api-what-is-the-difference-between-authentication-and-authorization-and-how-are-these-processes-implemented-with-tokens)

**Ý trả lời:**
- Authentication: "bạn là ai" (đăng nhập, kiểm token hợp lệ) → sai trả 401.
- Authorization: "bạn được làm gì" (role, permission, sở hữu tài nguyên) → sai trả 403.
- Với JWT: login thành công → server ký token chứa `sub`, role...; client gửi `Authorization: Bearer <token>`; guard verify chữ ký và hạn.
- Trong Nest cả hai thường hiện thực bằng guard.

**Hỏi xoáy tiếp:** Có nên để thông tin nhạy cảm trong JWT payload? → Không; payload chỉ base64, ai cũng decode được — JWT ký để chống sửa, không mã hóa.

### 20. Bảo mật cơ bản cho app NestJS: CORS, Helmet và những gì nữa?
`Junior` · nguồn: [README #40 CORS](../sources/NestJS-Interview-Questions-And-Answers/README.md#how-does-nestjs-handle-cors-cross-origin-resource-sharing), [README #48 secure your NestJS application](../sources/NestJS-Interview-Questions-And-Answers/README.md#how-can-you-secure-your-nestjs-application)

**Ý trả lời:**
- CORS: `app.enableCors({ origin: ['https://app.example.com'], credentials: true })` — chỉ whitelist domain cần thiết.
- `helmet` để set header bảo mật (CSP, HSTS, X-Content-Type-Options...).
- Validate input bằng `ValidationPipe` + `whitelist`, rate limit bằng `@nestjs/throttler`.
- Hash mật khẩu (bcrypt/argon2), không log secret, giữ dependency cập nhật.

**Hỏi xoáy tiếp:** CORS có bảo vệ API khỏi Postman/curl không? → Không; CORS chỉ là cơ chế của trình duyệt, server vẫn phải tự xác thực mọi request.

---

## Middle (20)

### 21. Trình bày thứ tự request lifecycle trong NestJS.
`Middle` · nguồn: bổ sung — https://docs.nestjs.com/faq/request-lifecycle

**Ý trả lời:**
- Thứ tự: **middleware → guard → interceptor (before) → pipe → handler → interceptor (after) → exception filter** → response.
- Trong mỗi loại: middleware global rồi tới module; guard/interceptor/pipe theo global → controller → route (pipe còn thêm cấp param).
- Interceptor phần "after" chạy ngược: route → controller → global (RxJS first-in, last-out).
- Exception filter là ngoại lệ: tìm từ route → controller → global, và chỉ **một** filter bắt lỗi, không chuyền tiếp.

**Hỏi xoáy tiếp:** Lỗi ném trong middleware được filter nào bắt? → Chỉ filter global bắt được, vì middleware chạy trước khi có ngữ cảnh controller/route.

### 22. Middleware, guard, interceptor khác nhau thế nào? Khi nào chọn cái nào?
`Middle` · nguồn: [README #19 interceptors vs middleware](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-is-the-difference-between-interceptors-and-middleware)

**Ý trả lời:**
- Middleware: không biết handler, thao tác `req/res` thô → logging thô, request-id, body parser.
- Guard: có `ExecutionContext`, chỉ trả cho/không cho → auth, role, permission.
- Interceptor: có context và bọc được cả kết quả trả về (Observable) → transform response, cache, timeout, đo thời gian.
- Pipe: chỉ xử lý từng tham số đầu vào → validate/transform.

**Hỏi xoáy tiếp:** Check quyền đặt trong interceptor được không? → Được nhưng sai vị trí: interceptor chạy sau guard và khó đọc; quyết định "có được vào không" thuộc về guard.

### 23. Cấu hình `ValidationPipe` global với `whitelist`, `forbidNonWhitelisted`, `transform` có tác dụng gì?
`Middle` · nguồn: bổ sung — https://docs.nestjs.com/techniques/validation

**Ý trả lời:**
- `whitelist: true`: tự bỏ field không có decorator validator trong DTO → chống mass assignment (vd client gửi `role: 'admin'`).
- `forbidNonWhitelisted: true`: thay vì bỏ thì báo lỗi 400 khi có field lạ.
- `transform: true`: biến plain object thành instance DTO và chuyển kiểu primitive cho `@Param`/`@Query` theo type khai báo.
- `transformOptions: { enableImplicitConversion: true }`: chuyển kiểu ngầm theo type TS (cẩn thận: `'false'` → `true`).

```ts
app.useGlobalPipes(new ValidationPipe({
  whitelist: true, forbidNonWhitelisted: true, transform: true,
}));
```

**Hỏi xoáy tiếp:** Validate mảng object lồng nhau thế nào? → `@ValidateNested({ each: true })` + `@Type(() => ItemDto)` (class-transformer), thiếu `@Type` thì object lồng không được validate.

### 24. `ExecutionContext` và `ArgumentsHost` là gì?
`Middle` · nguồn: [README #45 ExecutionContext](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-is-the-purpose-of-executioncontext-in-nestjs), [README #41](../sources/NestJS-Interview-Questions-And-Answers/README.md#explain-the-purpose-of-the-executioncontext-in-nestjs-middleware)

**Ý trả lời:**
- `ArgumentsHost`: bọc các tham số của handler, đổi theo transport: `switchToHttp()`, `switchToRpc()`, `switchToWs()`; `getType()` cho biết loại.
- `ExecutionContext` kế thừa `ArgumentsHost`, thêm `getHandler()` và `getClass()` → đọc metadata bằng `Reflector`.
- Guard và interceptor nhận `ExecutionContext`; exception filter nhận `ArgumentsHost`.
- Nhờ vậy cùng một guard/interceptor dùng chung được cho HTTP, microservice, WebSocket.

**Hỏi xoáy tiếp:** Middleware có `ExecutionContext` không? → Không; middleware chỉ có `req, res, next` (nguồn câu 41 ghi nhầm điểm này).

### 25. Custom provider: `useClass`, `useValue`, `useFactory`, `useExisting` dùng khi nào?
`Middle` · nguồn: [README #30 custom providers](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-are-custom-providers-and-how-do-they-differ-from-standard-providers-in-nestjs)

**Ý trả lời:**
- `useClass`: chọn implementation theo token (vd `PaymentGateway` → `StripeGateway` hoặc `MockGateway` theo env).
- `useValue`: inject hằng số/object có sẵn, rất hay dùng để mock khi test.
- `useFactory` + `inject: [ConfigService]`: tạo provider động, có thể `async` (vd kết nối Redis trước khi app chạy).
- `useExisting`: tạo alias token trỏ tới provider đã có.
- Token có thể là class, string hoặc symbol; token không phải class thì inject bằng `@Inject(TOKEN)`.

**Hỏi xoáy tiếp:** Async provider ảnh hưởng gì tới bootstrap? → Nest đợi Promise của factory resolve xong mới khởi tạo các provider phụ thuộc nó, nên lỗi kết nối sẽ làm app fail ngay lúc khởi động.

### 26. Dynamic module là gì? `forRoot`, `forFeature`, `register` khác nhau ra sao?
`Middle` · nguồn: bổ sung — https://docs.nestjs.com/fundamentals/dynamic-modules

**Ý trả lời:**
- Dynamic module là method static trả về `DynamicModule` (`{ module, providers, exports }`) tùy theo tham số truyền vào.
- Quy ước: `forRoot()` cấu hình một lần cho cả app (kết nối DB, config); `forFeature()` cấu hình phần riêng từng module dùng; `register()` cấu hình riêng mỗi lần import.
- Bản `Async` (`forRootAsync({ useFactory, inject })`) để lấy option từ `ConfigService`.
- Có `ConfigurableModuleBuilder` giúp tự sinh `register/registerAsync` đỡ boilerplate.

**Hỏi xoáy tiếp:** Ví dụ thực tế? → `ConfigModule.forRoot()`, `BullModule.forRoot()` + `BullModule.registerQueue()`, `JwtModule.registerAsync()`.

### 27. Injection scopes trong NestJS gồm những gì? Trade-off?
`Middle` · nguồn: bổ sung — https://docs.nestjs.com/fundamentals/injection-scopes

**Ý trả lời:**
- `DEFAULT` (singleton): một instance cho cả app — mặc định và nên dùng.
- `REQUEST`: tạo instance mới cho mỗi request, inject được `REQUEST` để đọc request hiện tại.
- `TRANSIENT`: mỗi consumer được một instance riêng.
- Scope **lan ngược lên** chuỗi inject: controller phụ thuộc service request-scoped cũng thành request-scoped → tốn tạo object mỗi request, ảnh hưởng latency.

**Hỏi xoáy tiếp:** Cần thông tin user/tenant trong service mà không muốn request scope? → Truyền qua tham số, hoặc dùng `AsyncLocalStorage` (vd thư viện `nestjs-cls`), hoặc durable provider.

### 28. Circular dependency là gì và xử lý thế nào?
`Middle` · nguồn: [README #38 Circular dependency](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-is-circular-dependency-dependency-cycle-in-nestjs-and-how-can-they-be-fixed)

**Ý trả lời:**
- Hai provider (hoặc hai module) phụ thuộc lẫn nhau: A cần B, B cần A → Nest không biết tạo cái nào trước.
- Tạm xử lý bằng `forwardRef()` ở **cả hai phía**: `@Inject(forwardRef(() => BService))` và `imports: [forwardRef(() => BModule)]`.
- Hoặc dùng `ModuleRef.get()` để lấy lazy sau khi khởi tạo.
- Cách gốc: thiết kế lại — tách phần dùng chung ra module thứ 3, hoặc dùng event để đảo chiều phụ thuộc.

**Hỏi xoáy tiếp:** Ngoài DI thì circular còn đến từ đâu? → Từ file barrel `index.ts` import vòng, làm class bị `undefined` lúc decorator chạy; nên tránh barrel cho module/provider.

### 29. Lifecycle hooks của NestJS gồm những gì?
`Middle` · nguồn: bổ sung — https://docs.nestjs.com/fundamentals/lifecycle-events

**Ý trả lời:**
- Khởi động: `onModuleInit()` (module đã resolve dependency) → `onApplicationBootstrap()` (mọi module đã init, trước khi listen).
- Tắt: `onModuleDestroy()` → `beforeApplicationShutdown(signal)` → `onApplicationShutdown(signal)`.
- Hook tắt chỉ chạy khi gọi `app.enableShutdownHooks()` (lắng nghe SIGTERM...) hoặc `app.close()`.
- Ví dụ: `PrismaService.onModuleInit()` gọi `$connect()`, `onModuleDestroy()` gọi `$disconnect()`.

**Hỏi xoáy tiếp:** Provider request-scoped có chạy lifecycle hook không? → Không; hook chỉ áp dụng cho provider/module khởi tạo lúc bootstrap.

### 30. Hiện thực JWT access token + refresh token trong NestJS thế nào?
`Middle` · nguồn: [README #24 @nestjs/jwt](../sources/NestJS-Interview-Questions-And-Answers/README.md#explain-the-purpose-of-the-nestjs-jwt-package-in-nestjs), [README #26–27 expiration & refresh](../sources/NestJS-Interview-Questions-And-Answers/README.md#describe-the-mechanism-for-a-token-refresh-in-nestjs-how-can-you-implement-an-automatic-token-refresh-strategy-to-maintain-user-sessions)

**Ý trả lời:**
- Login: verify mật khẩu, ký **access token** ngắn hạn (5–15 phút) và **refresh token** dài hạn (7–30 ngày) bằng secret khác nhau qua `JwtService.signAsync()`.
- Lưu **hash** của refresh token trong DB (gắn user/device); trả refresh qua cookie `httpOnly, secure, sameSite`.
- `/auth/refresh`: verify refresh, so hash trong DB, cấp cặp token mới và **rotate** (vô hiệu refresh cũ).
- Phát hiện refresh cũ bị dùng lại → nghi bị đánh cắp, thu hồi cả "family" token của user.
- Guard verify access bằng `JwtService.verifyAsync()` (tự viết) hoặc `@nestjs/passport` + `passport-jwt`.

**Hỏi xoáy tiếp:** Logout với JWT stateless thế nào? → Xóa/thu hồi refresh token trong DB; access token còn sống tới khi hết hạn (nên để ngắn), cần chặn ngay thì dùng denylist theo `jti` trên Redis.

### 31. Hiện thực RBAC bằng custom decorator + `Reflector` thế nào?
`Middle` · nguồn: bổ sung — https://docs.nestjs.com/security/authorization

**Ý trả lời:**
- Tạo decorator gắn metadata role: `Reflector.createDecorator<Role[]>()` (v10+) hoặc `SetMetadata('roles', roles)`.
- `RolesGuard` inject `Reflector`, đọc role yêu cầu từ handler/class, so với `request.user.roles`.
- Guard này chạy **sau** auth guard (đã có `request.user`).

```ts
export const Roles = Reflector.createDecorator<Role[]>();
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}
  canActivate(ctx: ExecutionContext) {
    const roles = this.reflector.getAllAndOverride(Roles, [ctx.getHandler(), ctx.getClass()]);
    if (!roles) return true;
    const { user } = ctx.switchToHttp().getRequest();
    return roles.some((r) => user?.roles?.includes(r));
  }
}
```

**Hỏi xoáy tiếp:** RBAC không đủ khi nào? → Khi cần kiểm "chỉ chủ sở hữu được sửa bài của mình" — cần ABAC/policy (vd CASL) kiểm theo dữ liệu tài nguyên.

### 32. Làm sao bật auth guard global nhưng vẫn có route public?
`Middle` · nguồn: bổ sung — https://docs.nestjs.com/security/authentication

**Ý trả lời:**
- Đăng ký guard global qua provider `{ provide: APP_GUARD, useClass: AuthGuard }` để guard được DI (inject `JwtService`, `Reflector`).
- Tạo `@Public()` = `SetMetadata(IS_PUBLIC_KEY, true)`.
- Trong guard: `reflector.getAllAndOverride(IS_PUBLIC_KEY, [handler, class])` → nếu true thì `return true` bỏ qua kiểm token.
- Ưu điểm: "secure by default" — quên gắn guard thì route vẫn bị khóa, không bị lộ.

**Hỏi xoáy tiếp:** `getAllAndOverride` khác `getAllAndMerge`? → `Override` lấy giá trị đầu tiên tìm thấy (method ưu tiên hơn class); `Merge` gộp metadata từ cả method và class thành mảng/object.

### 33. Viết custom param decorator thế nào? Ví dụ `@CurrentUser()`.
`Middle` · nguồn: bổ sung — https://docs.nestjs.com/custom-decorators

**Ý trả lời:**
- Dùng `createParamDecorator((data, ctx: ExecutionContext) => ...)` để lấy dữ liệu từ request.
- `data` là tham số truyền vào decorator, vd `@CurrentUser('id')` chỉ lấy id.
- Gộp nhiều decorator thành một bằng `applyDecorators(UseGuards(...), Roles(...), ApiBearerAuth())`.

```ts
export const CurrentUser = createParamDecorator(
  (field: string | undefined, ctx: ExecutionContext) => {
    const user = ctx.switchToHttp().getRequest().user;
    return field ? user?.[field] : user;
  },
);
```

**Hỏi xoáy tiếp:** Pipe có chạy trên custom param decorator không? → Có, nhưng muốn `ValidationPipe` global validate nó thì phải bật `validateCustomDecorators: true`.

### 34. Tích hợp Prisma vào NestJS thế nào?
`Middle` · nguồn: [README #37 database interactions](../sources/NestJS-Interview-Questions-And-Answers/README.md#how-does-nestjs-handle-database-interactions-and-what-are-the-supported-databases) + bổ sung — https://docs.nestjs.com/recipes/prisma

**Ý trả lời:**
- Tạo `PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy`: `onModuleInit` gọi `$connect()`, `onModuleDestroy` gọi `$disconnect()`.
- Prisma 7 bắt buộc truyền driver adapter vào client, vd `new PrismaPg({ connectionString })` rồi `super({ adapter })`; client generate từ generator `prisma-client` ra thư mục `output`.
- Đặt `PrismaService` trong `PrismaModule` (`@Global()` hoặc export), các service khác inject để query.
- Nest không ràng buộc ORM: TypeORM, MikroORM, Mongoose, Drizzle đều dùng được.

**Hỏi xoáy tiếp:** Vì sao gọi `$connect()` trong `onModuleInit`? → Để kết nối lỗi thì fail ngay lúc khởi động, thay vì lỗi ở request đầu tiên.

### 35. Xử lý transaction với Prisma trong NestJS thế nào?
`Middle` · nguồn: [README #54 database transactions](../sources/NestJS-Interview-Questions-And-Answers/README.md#how-can-you-handle-database-transactions-in-nestjs-and-why-are-transactions-important-in-certain-scenarios)

**Ý trả lời:**
- Transaction đảm bảo nhiều thao tác cùng thành công hoặc cùng rollback (vd trừ tiền ví + tạo đơn hàng).
- Batch: `prisma.$transaction([op1, op2])` cho các lệnh độc lập.
- Interactive: `prisma.$transaction(async (tx) => { ... })` khi bước sau phụ thuộc kết quả bước trước; chỉ dùng `tx` bên trong.
- Giữ transaction ngắn, không gọi HTTP bên ngoài trong transaction; cần có thể set `isolationLevel`, `timeout`.

**Hỏi xoáy tiếp:** Truyền `tx` qua nhiều service thế nào cho gọn? → Truyền `tx` làm tham số, hoặc dùng `AsyncLocalStorage` (vd `@nestjs-cls/transactional`) để repository tự lấy transaction hiện tại.

### 36. Viết unit test cho service/controller với `Test.createTestingModule` thế nào?
`Middle` · nguồn: [README #20 testing frameworks](../sources/NestJS-Interview-Questions-And-Answers/README.md#what-testing-frameworks-work-best-with-nestjs) + bổ sung — https://docs.nestjs.com/fundamentals/testing

**Ý trả lời:**
- `Test.createTestingModule({ providers: [UsersService, { provide: PrismaService, useValue: prismaMock }] }).compile()` dựng một DI container thu nhỏ.
- Lấy instance bằng `moduleRef.get(UsersService)`; provider request/transient-scoped thì dùng `resolve()`.
- Thay dependency thật bằng `.overrideProvider(X).useValue(mock)`; tương tự có `overrideGuard`, `overrideInterceptor`, `overridePipe`.
- Mặc định Nest dùng Jest + supertest; mock bằng `jest.fn()`.

```ts
const moduleRef = await Test.createTestingModule({
  providers: [UsersService, { provide: PrismaService, useValue: { user: { findUnique: jest.fn() } } }],
}).compile();
const service = moduleRef.get(UsersService);
```

**Hỏi xoáy tiếp:** Unit test service có cần DB thật không? → Không, mock Prisma; DB thật dành cho integration/e2e test (vd Postgres chạy bằng Docker/Testcontainers).

### 37. Viết e2e test cho API NestJS thế nào?
`Middle` · nguồn: bổ sung — https://docs.nestjs.com/fundamentals/testing

**Ý trả lời:**
- Tạo testing module từ `AppModule`, rồi `app = moduleRef.createNestApplication(); await app.init();`.
- Phải áp lại cấu hình global giống `main.ts` (ValidationPipe, prefix...) — nên tách hàm `setupApp(app)` dùng chung.
- Gọi bằng `request(app.getHttpServer()).post('/users').send(dto).expect(201)` (supertest).
- `afterAll(() => app.close())` để đóng kết nối, tránh Jest treo.

**Hỏi xoáy tiếp:** Làm sao bỏ qua auth trong e2e? → `.overrideGuard(AuthGuard).useValue({ canActivate: () => true })`, hoặc tốt hơn là login thật lấy token để test cả luồng.

### 38. Implement caching trong NestJS thế nào?
`Middle` · nguồn: [README #51 Caching](../sources/NestJS-Interview-Questions-And-Answers/README.md#how-can-you-implement-caching-in-nestjs) + bổ sung — https://docs.nestjs.com/techniques/caching

**Ý trả lời:**
- Cài `@nestjs/cache-manager` + `cache-manager`; `CacheModule.register({ ttl: 5000 })` — TTL tính bằng **mili giây**.
- Dùng thủ công: inject `CACHE_MANAGER` rồi `get/set/del` (cache-aside).
- Tự động: `CacheInterceptor` — mặc định chỉ cache route `GET`, tùy chỉnh bằng `@CacheKey()`, `@CacheTTL()`.
- Store Redis qua Keyv: `@keyv/redis` + `createKeyv('redis://...')` trong `registerAsync`; nhớ gắn listener `error`.

**Hỏi xoáy tiếp:** `CacheInterceptor` có hợp với dữ liệu theo user không? → Cẩn thận: key mặc định theo URL nên có thể trả dữ liệu user A cho user B; phải tự định nghĩa key có userId hoặc cache ở tầng service.

### 39. Serialization trong NestJS là gì? Ẩn field `password` thế nào?
`Middle` · nguồn: [README #57 Serialization and Deserialization](../sources/NestJS-Interview-Questions-And-Answers/README.md#explain-the-concept-of-serialization-and-deserialization-in-nestjs)

**Ý trả lời:**
- Serialization: biến đổi object trước khi trả về client; deserialization: biến JSON request thành DTO (do `ValidationPipe` + class-transformer làm).
- `ClassSerializerInterceptor` + `@Exclude()`/`@Expose()`/`@Transform()` trên class response.
- Chỉ hoạt động khi trả về **instance class**, không phải plain object — với Prisma (trả plain object) cần `plainToInstance(UserEntity, user)` hoặc chọn field bằng `select`.
- Cách đơn giản nhất với Prisma: `select`/`omit` field nhạy cảm ngay ở query.

**Hỏi xoáy tiếp:** `@Exclude` có làm query nhẹ hơn không? → Không, dữ liệu vẫn được đọc từ DB; muốn giảm tải thì `select` ở query.

### 40. Xử lý background job và lịch chạy (cron) trong NestJS thế nào?
`Middle` · nguồn: [README #53 schedule tasks](../sources/NestJS-Interview-Questions-And-Answers/README.md#how-can-you-schedule-tasks-in-nestjs) + bổ sung — https://docs.nestjs.com/techniques/queues

**Ý trả lời:**
- Cron: `@nestjs/schedule`, `ScheduleModule.forRoot()`, dùng `@Cron('0 * * * *')`, `@Interval()`, `@Timeout()`.
- Queue: `@nestjs/bullmq` (BullMQ trên Redis): `BullModule.forRoot({ connection })`, `registerQueue({ name: 'email' })`, `@InjectQueue('email')` rồi `queue.add()`.
- Consumer: `@Processor('email') class extends WorkerHost { async process(job) {...} }`.
- Queue có retry/backoff, delay, concurrency, giúp API trả nhanh còn việc nặng xử lý nền.

**Hỏi xoáy tiếp:** Chạy 3 instance thì `@Cron` có bị chạy 3 lần không? → Có; phải dùng distributed lock (Redis `SET NX EX`), chỉ bật cron ở một instance, hoặc dùng repeatable job của BullMQ.

---

## Senior (10)

### 41. Microservices trong NestJS: transport, `@MessagePattern` vs `@EventPattern`, `send` vs `emit`?
`Senior` · nguồn: [README #58 middleware in Microservices](../sources/NestJS-Interview-Questions-And-Answers/README.md#explain-the-role-of-nestjs-middleware-in-the-context-of-microservices-and-provide-a-scenario-where-middleware-is-beneficial-in-a-microservices-setup) + bổ sung — https://docs.nestjs.com/microservices/basics

**Ý trả lời:**
- `@nestjs/microservices` hỗ trợ transport: TCP, Redis, NATS, MQTT, RabbitMQ, Kafka, gRPC; code handler gần như không đổi khi đổi transport.
- `@MessagePattern` = request-response (caller chờ kết quả); `@EventPattern` = fire-and-forget event.
- `ClientProxy.send()` trả Observable **cold** (phải subscribe/`firstValueFrom` mới gửi); `emit()` gửi ngay.
- Hybrid app: `app.connectMicroservice()` + `startAllMicroservices()` để vừa phục vụ HTTP vừa nghe message.
- Lưu ý: middleware không áp dụng cho microservice handler; dùng guard/interceptor/pipe/filter (filter dùng `RpcException`).

**Hỏi xoáy tiếp:** Khi nào dùng request-response giữa service? → Hạn chế; nó tạo coupling theo thời gian (service B chết thì A lỗi). Ưu tiên event bất đồng bộ, chỉ dùng sync khi cần câu trả lời ngay và có timeout.

### 42. Làm sao scale ngang một ứng dụng NestJS?
`Senior` · nguồn: bổ sung — https://docs.nestjs.com/techniques/performance

**Ý trả lời:**
- Node chạy một thread JS → scale bằng nhiều process/instance (PM2 cluster, nhiều pod K8s) sau load balancer.
- Điều kiện: app **stateless** — session, cache, rate limit, lock, WebSocket state phải đưa ra Redis/DB, không giữ trong RAM.
- WebSocket nhiều instance: dùng Redis adapter cho Socket.IO; throttler dùng storage Redis để limit đúng trên toàn cụm.
- Nút cổ chai thường là DB: connection pool (mỗi instance × pool size ≤ max connections), read replica, index, PgBouncer.

**Hỏi xoáy tiếp:** 10 pod mỗi pod pool 20 kết nối, Postgres max 100 thì sao? → Cạn kết nối, request treo/lỗi; giảm pool mỗi pod hoặc đặt PgBouncer ở giữa.

### 43. Tối ưu performance NestJS: bạn sẽ nhìn vào đâu?
`Senior` · nguồn: bổ sung — https://docs.nestjs.com/techniques/performance

**Ý trả lời:**
- Đo trước (APM, p95/p99 latency, flame graph) rồi mới tối ưu; đa số chậm do DB/IO chứ không phải framework.
- DB: N+1 query (Prisma `include`/`select` hợp lý), thiếu index, trả quá nhiều field, phân trang bằng cursor thay offset lớn.
- Framework: tránh `Scope.REQUEST` lan rộng, đổi `FastifyAdapter` khi throughput quan trọng, nén/gzip ở reverse proxy.
- Việc nặng CPU: đẩy sang queue hoặc worker thread để không chặn event loop; cache dữ liệu đọc nhiều.

**Hỏi xoáy tiếp:** Chuyển sang Fastify có rủi ro gì? → Middleware/thư viện riêng của Express (vd một số plugin, `@Res()` kiểu Express) không chạy được, phải đổi sang plugin Fastify tương ứng.

### 44. Thiết kế multi-tenant trong NestJS: request scope, durable provider hay CLS?
`Senior` · nguồn: bổ sung — https://docs.nestjs.com/fundamentals/injection-scopes

**Ý trả lời:**
- Request-scoped provider đọc `tenantId` từ request: đơn giản nhưng tạo lại cả cây dependency mỗi request → tốn khi tải cao.
- **Durable provider** (`durable: true` + `ContextIdStrategy`): gom theo tenant, mỗi tenant một sub-tree dùng lại → hợp khi số tenant hữu hạn.
- **CLS / `AsyncLocalStorage`**: provider vẫn singleton, tenantId lấy từ context async → nhẹ, phổ biến.
- Tầng dữ liệu: cột `tenant_id` + Postgres Row-Level Security, schema riêng, hoặc DB riêng — đánh đổi cách ly và chi phí vận hành.

**Hỏi xoáy tiếp:** Rủi ro lớn nhất của multi-tenant? → Rò dữ liệu chéo tenant (quên filter `tenant_id`, cache key thiếu tenant); phòng bằng RLS ở DB và test tự động cho cách ly.

### 45. Áp dụng Clean Architecture / Dependency Inversion trong NestJS thế nào?
`Senior` · nguồn: [README #52 Dependency Inversion Principle](../sources/NestJS-Interview-Questions-And-Answers/README.md#explain-the-purpose-of-the-dependency-inversion-principle-dip-in-nestjs), [README #59 coupling](../sources/NestJS-Interview-Questions-And-Answers/README.md#discuss-the-different-types-of-coupling-such-as-tight-coupling-and-loose-coupling-and-provide-examples-of-how-nestjs-modules-contribute-to-achieving-loose-coupling-in-a-modularized-application)

**Ý trả lời:**
- Domain/use case phụ thuộc vào **abstraction** (abstract class `UserRepository` hoặc symbol token), không phụ thuộc Prisma trực tiếp.
- Infrastructure cung cấp implementation: `{ provide: UserRepository, useClass: PrismaUserRepository }`.
- Module theo bounded context, chỉ `exports` API công khai; module khác không chạm vào provider nội bộ.
- Trade-off: thêm lớp và boilerplate; app CRUD nhỏ dùng service + Prisma trực tiếp là đủ, áp dụng khi domain phức tạp hoặc cần thay hạ tầng.

**Hỏi xoáy tiếp:** Dùng abstract class làm token có lợi gì so với symbol? → Vừa là kiểu TS vừa tồn tại ở runtime, nên inject được không cần `@Inject()`.

### 46. Các failure mode khi giao tiếp giữa services/queue và cách phòng?
`Senior` · nguồn: bổ sung — https://docs.nestjs.com/microservices/basics

**Ý trả lời:**
- Service chậm/chết: luôn đặt **timeout** (`pipe(timeout(3000))` với `ClientProxy`, timeout HTTP client), circuit breaker để không dồn request.
- Retry gây xử lý trùng → handler phải **idempotent** (idempotency key, unique constraint, bảng `processed_messages`).
- Ghi DB xong nhưng publish event lỗi → mất event: dùng **Transactional Outbox** (ghi event cùng transaction, worker đẩy đi sau).
- Message lỗi mãi: retry có backoff rồi đưa vào **DLQ**/failed jobs để điều tra.
- Transaction xuyên service: dùng Saga (bù trừ) thay vì distributed transaction 2PC.

**Hỏi xoáy tiếp:** Kafka/BullMQ đảm bảo exactly-once không? → Thực tế coi là at-least-once; exactly-once ở mức nghiệp vụ đạt được nhờ idempotency ở consumer.

### 47. Graceful shutdown và health check khi chạy NestJS trên Kubernetes?
`Senior` · nguồn: bổ sung — https://docs.nestjs.com/fundamentals/lifecycle-events, https://docs.nestjs.com/recipes/terminus

**Ý trả lời:**
- Gọi `app.enableShutdownHooks()` để khi nhận SIGTERM, Nest chạy `onModuleDestroy`/`onApplicationShutdown`: đóng HTTP server, đóng DB pool, dừng worker queue.
- Đặt `terminationGracePeriodSeconds` đủ để request đang chạy xử lý xong; job queue phải chịu được việc bị ngắt giữa chừng.
- `@nestjs/terminus`: endpoint `/health` kiểm DB, Redis, memory, disk.
- Phân biệt **liveness** (process còn sống, không check phụ thuộc bên ngoài) và **readiness** (sẵn sàng nhận traffic, check DB...).

**Hỏi xoáy tiếp:** Liveness check DB thì nguy hiểm gì? → DB chậm một lúc là K8s restart toàn bộ pod hàng loạt, biến sự cố nhỏ thành sập dây chuyền.

### 48. Observability cho NestJS: logging, tracing, correlation id?
`Senior` · nguồn: bổ sung — https://docs.nestjs.com/techniques/logger

**Ý trả lời:**
- Log JSON có cấu trúc (`nestjs-pino`), có level, không log secret/PII.
- Correlation/request id: middleware đọc hoặc tạo `x-request-id`, lưu vào `AsyncLocalStorage` để mọi log trong request đều có id; truyền tiếp sang service khác qua header/message metadata.
- Tracing phân tán bằng OpenTelemetry (auto-instrument HTTP, Prisma, Redis) → thấy request đi qua đâu, chậm ở đâu.
- Metrics (Prometheus): RPS, latency p95/p99, error rate, độ dài queue; global exception filter log lỗi 5xx kèm context.

**Hỏi xoáy tiếp:** Vì sao không dùng request-scoped logger để gắn request id? → Request scope lan ra cả cây dependency, tốn hiệu năng; `AsyncLocalStorage` cho kết quả tương tự mà provider vẫn singleton.

### 49. Rate limiting và chống lạm dụng API khi chạy nhiều instance?
`Senior` · nguồn: [README #48 secure your NestJS application](../sources/NestJS-Interview-Questions-And-Answers/README.md#how-can-you-secure-your-nestjs-application) + bổ sung — https://docs.nestjs.com/security/rate-limiting

**Ý trả lời:**
- `@nestjs/throttler`: `ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }])` (ttl tính bằng ms) + `ThrottlerGuard` qua `APP_GUARD`; chỉnh từng route bằng `@Throttle()`/`@SkipThrottle()`.
- Mặc định lưu bộ đếm trong RAM → nhiều instance thì limit sai; cần storage Redis dùng chung.
- Sau proxy/load balancer phải cấu hình `trust proxy` để lấy đúng IP client, nếu không mọi người chung một IP.
- Nhiều lớp: rate limit ở gateway/CDN, limit chặt cho login/OTP theo cả IP lẫn tài khoản, sliding window/token bucket bằng Redis Lua để atomic.

**Hỏi xoáy tiếp:** Chỉ limit theo IP có đủ cho login? → Không; attacker xoay IP được, nên limit thêm theo username/email và khóa tạm hoặc CAPTCHA sau N lần sai.

### 50. Khi nào nên tách monolith NestJS thành microservices? Dùng event nội bộ/CQRS thế nào?
`Senior` · nguồn: bổ sung — https://docs.nestjs.com/recipes/cqrs, https://docs.nestjs.com/techniques/events

**Ý trả lời:**
- Mặc định bắt đầu bằng **modular monolith**: module theo domain, ranh giới rõ, giao tiếp qua service export hoặc event nội bộ (`@nestjs/event-emitter`).
- Tách service khi có lý do thật: scale khác biệt, team độc lập deploy, yêu cầu cách ly lỗi/công nghệ — không phải vì "trend".
- Cái giá: network failure, eventual consistency, tracing, deploy phức tạp, dữ liệu phân tán.
- `@nestjs/cqrs` (CommandBus, QueryBus, EventBus) hợp với domain phức tạp; với CRUD đơn giản thì thừa.

**Hỏi xoáy tiếp:** Event của `@nestjs/event-emitter` có bền không? → Không; nằm trong RAM, process chết là mất — việc quan trọng phải dùng queue/outbox.
