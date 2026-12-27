import { ProfileData } from '../types/portfolio';

/**
 * Centralized portfolio profile data for Cao Hữu Trí.
 * Edit contact links (linkedinUrl, cvUrl, liveUrl) at the top of this object when ready.
 */
export const profile: ProfileData = {
  brandMark: 'CHT.',
  fullName: 'Cao Hữu Trí',
  displayName: {
    en: 'Cao Huu Tri',
    vi: 'Cao Hữu Trí',
  },
  headlineRole: {
    en: 'Backend Developer (.NET 8 & PostgreSQL)',
    vi: 'Lập trình viên Backend (.NET 8 & PostgreSQL)',
  },
  availabilityBadge: {
    en: 'Open to Backend .NET Developer Roles',
    vi: 'Sẵn sàng cho vị trí Backend .NET Developer',
  },
  heroSummary: {
    en: 'Bachelor of Software Engineering graduate from FPT University and former FPT Software OJT Intern (.NET Program), ranking #1 contributor across two .NET 8 + PostgreSQL team projects. Focused on Backend development with C#, ASP.NET Core, Clean Architecture, CQRS, database concurrency, third-party integrations, xUnit testing, and Docker deployment on Linux Cloud VPS — alongside practical React/TypeScript API integration.',
    vi: 'Cử nhân Kỹ thuật Phần mềm tốt nghiệp Đại học FPT, từng thực tập OJT tại FPT Software (Chương trình .NET) và là #1 contributor ở hai dự án hệ thống .NET 8 + PostgreSQL thực tế. Tập trung phát triển Backend với C#, ASP.NET Core, Clean Architecture, CQRS, xử lý đồng thời CSDL, tích hợp dịch vụ bên thứ ba, kiểm thử xUnit và triển khai Docker trên Linux Cloud VPS — kết hợp kinh nghiệm tích hợp API phía React/TypeScript.',
  },
  location: {
    en: 'Ho Chi Minh City, Vietnam',
    vi: 'TP. Hồ Chí Minh, Việt Nam',
  },
  email: 'caohuutri.contact@gmail.com',
  phone: '0356702429',
  phoneDisplay: '0356 702 429',
  zaloUrl: 'https://zalo.me/0356702429',
  githubUrl: 'https://github.com/caohuutri',
  githubHandle: '@caohuutri',
  // Set your LinkedIn URL here when available (e.g. 'https://www.linkedin.com/in/caohuutri')
  linkedinUrl: 'https://www.linkedin.com/in/caohuutri',
  // Place your CV file at public/cv.pdf and set cvUrl: '/cv.pdf' to show the Download CV button.
  cvUrl: '',
  avatarUrl: '/avatar.jpg',
  education: {
    school: {
      en: 'FPT University',
      vi: 'Đại học FPT',
    },
    degree: {
      en: 'Bachelor of Software Engineering',
      vi: 'Cử nhân Kỹ thuật Phần mềm (Software Engineering)',
    },
    studentId: 'SE184047',
    period: '2022 – 2026',
    highlights: {
      en: [
        'Top #1 code contributor in both EXE201 Startup (V-Closet) and SEP490 Capstone (HR Connect).',
        'Completed a 4-month enterprise OJT internship at FPT Software (.NET Program — HematologyLab).',
        'Focused on practical Backend development, database concurrency, automated testing, and containerized deployments.',
      ],
      vi: [
        'Thành viên có số lượng commit cao nhất (#1 contributor) ở cả Dự án Khởi nghiệp EXE201 (V-Closet) và Đồ án Tốt nghiệp SEP490 (HR Connect).',
        'Hoàn thành kỳ thực tập doanh nghiệp OJT 4 tháng tại FPT Software (Chương trình .NET — HematologyLab).',
        'Tập trung thực hành phát triển Backend, xử lý đồng thời CSDL, kiểm thử tự động và triển khai container.',
      ],
    },
  },
  terminalSnapshot: {
    command: 'whoami --engineering-profile',
    focus: '.NET 8 Minimal/Web API • Clean Architecture • CQRS',
    architecture: 'PostgreSQL 16 • Advisory Locks • SignalR • R2 / S3',
    integrations: 'VNPay • PayOS • Firebase FCM • Resend • OAuth',
    verifiedScale: '620+ commits | 1,821 BE tests | 2 Cloud VPS Apps',
    status: 'READY_FOR_BACKEND_TEAMS',
  },
  metrics: [
    {
      id: 'commits',
      value: '620+',
      label: {
        en: 'Non-Merge Commits',
        vi: 'Commits Code Thực',
      },
      detail: {
        en: '#1 contributor on main across HR Connect (520+) & V-Closet (95+)',
        vi: '#1 contributor trên nhánh main tại HR Connect (520+) & V-Closet (95+)',
      },
    },
    {
      id: 'tests',
      value: '1,821',
      label: {
        en: 'BE Unit & Integration Tests',
        vi: 'Unit & Integration Tests (BE)',
      },
      detail: {
        en: 'Backend xUnit coverage across domain, CQRS handlers, and repositories in HR Connect',
        vi: 'Kiểm thử Backend xUnit cho domain, CQRS handlers và repositories tại HR Connect',
      },
    },
    {
      id: 'domain',
      value: '73 / 12',
      label: {
        en: 'Entities & Background Workers',
        vi: 'Entities & Background Workers',
      },
      detail: {
        en: '45 Minimal API endpoint groups & 88 dynamic RBAC permissions',
        vi: '45 nhóm Minimal API endpoints & 88 quyền RBAC động',
      },
    },
    {
      id: 'deploy',
      value: '2 Live Apps',
      label: {
        en: 'Cloud VPS Deployments',
        vi: 'Triển khai Cloud VPS',
      },
      detail: {
        en: 'Self-deployed HR Connect & V-Closet on Linux Cloud VPS with Docker & Cloudflare',
        vi: 'Tự thuê & triển khai HR Connect và V-Closet trên Linux Cloud VPS với Docker & Cloudflare',
      },
    },
  ],
  projects: [
    {
      id: 'hr-connect',
      name: 'HR Connect',
      subtitle: {
        en: 'AI-Powered Recruitment & Affiliate Headhunting Platform (B2B2C)',
        vi: 'Nền tảng Tuyển dụng Đa mô hình & Mạng lưới Cộng tác viên Headhunt AI (B2B2C)',
      },
      badge: {
        en: 'Capstone Project — SEP490',
        vi: 'Đồ án Tốt nghiệp — SEP490',
      },
      period: '09/2026 – 12/2026',
      role: {
        en: 'Core Backend Developer & Deployment Owner',
        vi: 'Core Backend Developer & Phụ trách Triển khai',
      },
      teamContext: {
        en: 'Team of 5 • FPT University',
        vi: 'Nhóm 5 thành viên • Đại học FPT',
      },
      contributionStat: {
        en: '520+ non-merge commits (#1 contributor)',
        vi: '520+ commits code thực (#1 contributor)',
      },
      repoUrl: 'https://github.com/hoangqui794/hr-connect',
      repoNote: {
        en: 'Team Capstone Repository',
        vi: 'Repository Đồ án nhóm',
      },
      summary: {
        en: 'End-to-end B2B2C recruitment platform supporting 5 user roles across 3 business models (Contingency Headhunt, CV Sourcing, and Direct Application) with AI CV-JD scoring, VNPay billing, 30-day warranty tracking, and independent placement reconciliation.',
        vi: 'Nền tảng tuyển dụng B2B2C khép kín phục vụ 5 vai trò người dùng qua 3 mô hình dịch vụ (Tuyển dụng trọn gói, Cung cấp CV đạt chuẩn, Ứng tuyển trực tiếp) tích hợp AI chấm điểm CV-JD, thanh toán VNPay, bảo hành 30 ngày và đối soát nhận việc độc lập.',
      },
      scaleBadges: [
        '73 Entities',
        '45 Endpoint Groups',
        '88 RBAC Permissions',
        '12 Background Workers',
        '1,821 BE Tests',
        'Docker & Cloud VPS',
      ],
      techStack: [
        '.NET 8 Minimal API',
        'Clean Architecture',
        'CQRS (MediatR)',
        'FluentValidation',
        'PostgreSQL 16',
        'EF Core 8',
        'SignalR',
        'Cloudflare R2',
        'VNPay',
        'Resend',
        'SkiaSharp & PdfPig',
        'xUnit',
        'Docker',
        'Caddy',
        'GitHub Actions',
      ],
      diagramTitle: {
        en: 'System Architecture & Deployment Flow',
        vi: 'Kiến trúc Hệ thống & Luồng Triển khai',
      },
      diagramCaption: {
        en: 'Verified architecture across HRConnect (.NET 8), HRConnect-FE (React 18), ai-service-v2 (FastAPI), and Caddy edge routing.',
        vi: 'Kiến trúc thực tế kết nối HRConnect (.NET 8), HRConnect-FE (React 18), ai-service-v2 (FastAPI) và Caddy Reverse Proxy.',
      },
      deepDives: [
        {
          id: 'arch-cqrs',
          label: {
            en: 'Architecture & CQRS',
            vi: 'Kiến trúc & CQRS',
          },
          summary: {
            en: 'Participated in developing the 4-layer Clean Architecture and Vertical Slice CQRS backend structure for a multi-role recruitment domain.',
            vi: 'Tham gia phát triển Backend theo kiến trúc Clean Architecture 4 tầng kết hợp Vertical Slice CQRS cho nghiệp vụ tuyển dụng đa vai trò.',
          },
          highlights: {
            en: [
              'Participated in developing HRConnect.Domain, Application, Infrastructure, and Presentation using .NET 8 Minimal APIs, MediatR, and FluentValidation; collaborated on Swagger/OpenAPI contracts, setup guides, and regular sprint demos with instructors.',
              'Participated in building the initial PostgreSQL data model and collaborated with the 5-member team to expand the system to 73 entities, 45 /api/v1/* endpoint groups, and 88 dynamic RBAC permissions.',
              'Applied dynamic configuration conventions via IAdminBusinessSettings (43 PostgreSQL-backed commercial & AI weight settings) to keep business rules out of hardcoded handlers.',
            ],
            vi: [
              'Tham gia phát triển Backend theo khung Clean Architecture 4 tầng (Domain, Application, Infrastructure, Presentation) với .NET 8 Minimal APIs, MediatR, FluentValidation; phối hợp xây dựng và chuẩn hóa API contract (Swagger/OpenAPI), viết tài liệu hướng dẫn setup cho nhóm và demo định kỳ với giảng viên.',
              'Tham gia xây dựng mô hình dữ liệu PostgreSQL ban đầu và phối hợp cùng nhóm 5 thành viên mở rộng hệ thống lên 73 entities, 45 nhóm endpoint /api/v1/* và 88 quyền RBAC động.',
              'Áp dụng cơ chế cấu hình động qua IAdminBusinessSettings (43 tham số thương mại & trọng số AI lưu trong PostgreSQL) thay vì hardcode quy tắc nghiệp vụ trong handler.',
            ],
          },
          techFocus: ['.NET 8 Minimal API', 'MediatR CQRS', 'FluentValidation', 'EF Core 8', 'Dynamic RBAC'],
        },
        {
          id: 'dedup-concurrency',
          label: {
            en: '2-Layer Dedup & Concurrency',
            vi: 'Chống trùng 2 lớp & Concurrency',
          },
          summary: {
            en: 'Prevented attribution conflicts, duplicate submissions, and double-click race conditions under concurrent affiliate traffic.',
            vi: 'Ngăn chặn xung đột ghi nhận nguồn Affiliate, nộp trùng hồ sơ và race condition khi nhiều thao tác diễn ra đồng thời.',
          },
          highlights: {
            en: [
              'Layer 1 (Synchronous): Participated in developing normalized Email/Phone duplicate prevention serialized with PostgreSQL pg_advisory_xact_lock to reject duplicate submissions with 409 Conflict.',
              'Layer 2 (Cross-Profile): Combined binary CV SHA-256 hashing and HMAC-SHA256 normalized name hashes to detect potential duplicate candidate profiles.',
              'Developed Admin duplicate reconciliation & merge APIs handling concurrency with ConcurrencyToken and SELECT ... FOR UPDATE row locks, combined with SignalR for real-time data synchronization.',
            ],
            vi: [
              'Lớp 1 (Đồng bộ): Tham gia phát triển cơ chế chuẩn hóa Email/SĐT kết hợp khóa giao dịch PostgreSQL pg_advisory_xact_lock để ngăn chặn hồ sơ ứng tuyển trùng lặp tức thời (409 Conflict).',
              'Lớp 2 (Liên hồ sơ): Kết hợp kỹ thuật băm file CV (SHA-256) và mã băm họ tên chuẩn hóa (HMAC-SHA256) để phát hiện hồ sơ nghi trùng.',
              'Phát triển API đối soát, hợp nhất hồ sơ có xử lý đồng thời bằng ConcurrencyToken và khóa dòng SELECT ... FOR UPDATE, kết hợp SignalR để đồng bộ dữ liệu theo thời gian thực.',
            ],
          },
          techFocus: ['pg_advisory_xact_lock', 'SHA-256 & HMAC', 'FOR UPDATE', 'ConcurrencyToken', 'SignalR'],
        },
        {
          id: 'auth-storage',
          label: {
            en: 'Auth, Privacy & R2 Storage',
            vi: 'Auth, Bảo mật & Lưu trữ R2',
          },
          summary: {
            en: 'Secured multi-role authentication, PII-safe candidate consent flows, and durable Cloudflare R2 document storage.',
            vi: 'Đảm bảo bảo mật xác thực đa vai trò, quy trình Candidate Consent an toàn PII và lưu trữ CV trên Cloudflare R2.',
          },
          highlights: {
            en: [
              'Developed multi-role authentication workflows using Email OTP (Resend), JWT + HttpOnly Refresh Token rotation, logout-all-devices, and participated in implementing proxy-aware Rate Limiting.',
              'Developed a Candidate Consent workflow with a 48-hour validity period, using SHA-256 to store token hashes in the database.',
              'Integrated Cloudflare R2 (AWSSDK.S3) with Presigned URLs for CV storage along with safe file handling when database transactions roll back.',
            ],
            vi: [
              'Phát triển các luồng xác thực đa vai trò sử dụng Email OTP (Resend), JWT và HttpOnly Refresh Token Rotation; tham gia triển khai giới hạn tần suất request (Rate Limiting) sau reverse proxy.',
              'Phát triển cơ chế ghi nhận sự đồng ý của ứng viên (Candidate Consent) với thời hạn hiệu lực 48 giờ, sử dụng SHA-256 để lưu mã băm.',
              'Tích hợp Cloudflare R2 (Presigned URLs) để lưu trữ CV kèm xử lý an toàn file khi giao dịch DB rollback.',
            ],
          },
          techFocus: ['JWT + Refresh Rotation', 'Cloudflare R2', 'SHA-256 Consent', 'Resend API', 'Rate Limiter'],
        },
        {
          id: 'testing-cicd',
          label: {
            en: 'Testing & Deployment',
            vi: 'Kiểm thử & Triển khai',
          },
          summary: {
            en: 'Automated backend testing paired with containerized deployment on Linux Cloud VPS.',
            vi: 'Kiểm thử tự động tầng Backend kết hợp đóng gói Docker triển khai trên Linux Cloud VPS.',
          },
          highlights: {
            en: [
              'Contributed to the project’s 1,821 Backend xUnit unit and integration test suite, including Cloudflare R2 and PostgreSQL integration checks.',
              'Configured GitHub Actions CI workflows running dotnet build and automated test checks before merging Pull Requests into dev and main.',
              'Directly participated in setting up the Linux Cloud VPS and deploying the application via Docker Compose and Caddy reverse proxy.',
            ],
            vi: [
              'Đóng góp vào bộ 1,821 bài kiểm thử Backend xUnit (unit & integration tests) của dự án, bao gồm kiểm thử kết nối Cloudflare R2 và PostgreSQL.',
              'Cấu hình GitHub Actions CI tự động chạy dotnet build và kiểm thử trước khi merge Pull Request vào nhánh dev và main.',
              'Trực tiếp tham gia cài đặt Linux Cloud VPS và triển khai ứng dụng bằng Docker Compose + Caddy reverse proxy.',
            ],
          },
          techFocus: ['xUnit (1,821)', 'GitHub Actions', 'Docker Compose', 'Caddy', 'Linux VPS'],
        },
      ],
    },
    {
      id: 'v-closet',
      name: 'V-Closet',
      subtitle: {
        en: 'Smart Wardrobe Management & AI Fashion Assistant Platform',
        vi: 'Hệ thống Quản lý Tủ đồ Thông minh & Trợ lý Thời trang AI',
      },
      badge: {
        en: 'Startup Project — EXE201',
        vi: 'Dự án Khởi nghiệp — EXE201',
      },
      period: '05/2026 – 08/2026',
      role: {
        en: 'Lead Backend Developer',
        vi: 'Lead Backend Developer',
      },
      teamContext: {
        en: 'Cross-Platform Startup Team (API, Web, Mobile)',
        vi: 'Nhóm Khởi nghiệp Đa nền tảng (API, Web, Mobile)',
      },
      contributionStat: {
        en: '95+ non-merge commits (#1 contributor)',
        vi: '95+ commits code thực (#1 contributor)',
      },
      repoUrl: 'https://github.com/caohuutri/V-ClosetProject',
      repoNote: {
        en: 'Personal GitHub Repository',
        vi: 'Repository trên GitHub cá nhân',
      },
      summary: {
        en: 'Cross-platform AI fashion & smart wardrobe backend built on ASP.NET Core 8 Clean Architecture (29 controllers, 167 REST endpoints, 35 entities, 3 SignalR hubs), serving both Mobile App (94 endpoints) and Admin Web Portal (73 endpoints) with PayOS billing, RBAC, multi-channel notifications, and Docker deployment on Viettel Cloud VPS.',
        vi: 'Hệ thống Backend thời trang AI & quản lý tủ đồ xây dựng trên ASP.NET Core 8 Clean Architecture (29 controllers, 167 REST endpoints, 35 entities, 3 SignalR hubs), phục vụ đồng thời Mobile App (94 endpoints) và Web Admin (73 endpoints) với thanh toán PayOS, phân quyền RBAC, thông báo đa kênh và triển khai Docker trên Viettel Cloud VPS.',
      },
      scaleBadges: [
        '29 Controllers',
        '167 REST Endpoints',
        '94 Mobile / 73 Admin APIs',
        '35 Entities',
        '3 SignalR Hubs',
        'Viettel Cloud VPS',
      ],
      techStack: [
        'ASP.NET Core 8 Web API',
        'Clean Architecture',
        'PostgreSQL 16',
        'EF Core 8',
        'PayOS',
        'SignalR',
        'Firebase FCM',
        'Google OAuth',
        'AndroidPublisher API',
        'AWS S3',
        'Resend',
        'Docker Compose',
        'Nginx',
        'GitHub Actions',
      ],
      diagramTitle: {
        en: 'Backend Service & Integration Architecture',
        vi: 'Kiến trúc Backend & Tích hợp Đa kênh',
      },
      diagramCaption: {
        en: 'ASP.NET Core 8 Clean Architecture API serving Web & Mobile clients with PayOS billing, Firebase FCM, SignalR, and S3 storage.',
        vi: 'API ASP.NET Core 8 Clean Architecture phục vụ Web & Mobile với PayOS, Firebase FCM, SignalR và lưu trữ AWS S3.',
      },
      deepDives: [
        {
          id: 'arch-cicd',
          label: {
            en: 'Architecture, DB & Deploy',
            vi: 'Kiến trúc, DB & Triển khai',
          },
          summary: {
            en: 'Bootstrapped the ASP.NET Core 8 Clean Architecture foundation, PostgreSQL v3.0 schema, and Docker deployment on Viettel Cloud VPS.',
            vi: 'Khởi tạo nền tảng ASP.NET Core 8 Clean Architecture, ánh xạ CSDL PostgreSQL v3.0 và triển khai Docker trên Viettel Cloud VPS.',
          },
          highlights: {
            en: [
              'Bootstrapped 4-layer Clean Architecture (Domain, Application, Infrastructure, API) and mapped VClosetVersion30Context across 35 PostgreSQL v3.0 entities with Native Enums and optimized INT foreign keys.',
              'Provisioned the Viettel Cloud VPS, containerized the API with Docker Compose + Nginx reverse proxy, and connected GitHub Actions for automated deployments.',
              'Built and optimized the public product web landing page (V-ClosetWeb) with Schema.org SoftwareApplication SEO, canonical redirects, and Google Analytics APK download tracking.',
            ],
            vi: [
              'Khởi tạo kiến trúc Clean Architecture 4 tầng (Domain, Application, Infrastructure, API) và cấu hình VClosetVersion30Context cho 35 entities PostgreSQL v3.0 với Native Enums.',
              'Trực tiếp thuê & cài đặt Viettel Cloud VPS, đóng gói API bằng Docker Compose + Nginx reverse proxy và kết nối GitHub Actions để deploy tự động.',
              'Phát triển trang web giới thiệu sản phẩm (V-ClosetWeb) chuẩn SEO Schema.org SoftwareApplication, canonical redirect và theo dõi lượt tải APK qua Google Analytics.',
            ],
          },
          techFocus: ['Clean Architecture', 'PostgreSQL v3.0', 'Docker & Nginx', 'GitHub Actions', 'Viettel VPS'],
        },
        {
          id: 'mobile-apis',
          label: {
            en: 'Mobile APIs & Notifications',
            vi: 'Mobile APIs & Thông báo',
          },
          summary: {
            en: 'Powered core Mobile App authentication, user social features, and unified multi-channel notifications across 94 Mobile/User endpoints.',
            vi: 'Xây dựng các API cốt lõi cho Mobile App (xác thực, hồ sơ/tương tác người dùng) và hệ thống thông báo đa kênh trên 94 Mobile/User endpoints.',
          },
          highlights: {
            en: [
              'Built core Mobile App APIs: AuthController (11 endpoints: JWT, Google OAuth, OTP verification, Terms of Service tracking) and UsersController (11 endpoints: profiles, avatars, social following).',
              'Engineered unified NotificationService & NotificationsController (12 endpoints) combining SignalR real-time hubs, FirebaseAdmin (FCM) mobile push delivery, and Resend transactional/broadcast HTML emails.',
              'Supported user-targeted and role-targeted notification routing along with direct API integration debugging for Mobile and Admin Web teammates.',
            ],
            vi: [
              'Xây dựng các API Mobile cốt lõi: AuthController (11 endpoints: JWT, Google OAuth, xác thực OTP, lưu điều khoản) và UsersController (11 endpoints: hồ sơ, avatar, theo dõi bạn bè).',
              'Thiết kế NotificationService & NotificationsController (12 endpoints) hợp nhất SignalR Hub realtime, FirebaseAdmin FCM (push notification Mobile) và Resend (email giao dịch/broadcast).',
              'Hỗ trợ định tuyến thông báo theo người dùng hoặc nhóm vai trò, đồng thời trực tiếp hỗ trợ debug tích hợp API cùng đội Mobile và Web Admin.',
            ],
          },
          techFocus: ['AuthController (11)', 'UsersController (11)', 'SignalR', 'FirebaseAdmin FCM', 'Resend Email'],
        },
        {
          id: 'admin-web-apis',
          label: {
            en: 'Admin Web APIs & RBAC',
            vi: 'Admin Web APIs & Phân quyền',
          },
          summary: {
            en: 'Delivered permission-based RBAC, user moderation, revenue analytics, and Google Play review monitoring for the 73-endpoint Web Admin system.',
            vi: 'Phát triển hệ thống phân quyền RBAC, quản trị người dùng, báo cáo doanh thu và đồng bộ đánh giá ứng dụng cho 73 Web Admin endpoints.',
          },
          highlights: {
            en: [
              'Developed core Web Admin APIs (part of 15 Admin controllers / 73 Admin endpoints), including permission-based authorization via AdminPermissionsController (6 endpoints) and AdminPermissionService.',
              'Built AdminUsersController (9 endpoints) & AdminUserService for user administration, account banning/unbanning, deactivation, and moderation workflows.',
              'Developed AdminDashboardController (7 endpoints) & AdminDashboardService (revenue charts, role metrics, system alerts) plus GooglePlayReviewService pulling live reviews via Google Play AndroidPublisher v3 API.',
              'Integrated these Admin APIs directly into the V-Closet Web Admin (token-refresh auth service, SignalR real-time admin notifications, user/permission & subscription/finance management).',
            ],
            vi: [
              'Phát triển các API trọng yếu cho Web Admin (thuộc 15 Admin controllers / 73 Admin endpoints), bao gồm phân quyền theo permission qua AdminPermissionsController (6 endpoints) & AdminPermissionService.',
              'Xây dựng AdminUsersController (9 endpoints) & AdminUserService xử lý quản trị tài khoản, khóa/mở khóa, vô hiệu hóa và kiểm duyệt.',
              'Phát triển AdminDashboardController (7 endpoints) & AdminDashboardService (biểu đồ doanh thu, thống kê vai trò, cảnh báo hệ thống) và GooglePlayReviewService kéo đánh giá từ Google Play AndroidPublisher v3 API.',
              'Trực tiếp tích hợp các API quản trị này vào hệ thống Web Admin V-Closet (dịch vụ API tự refresh token, thông báo SignalR realtime, quản lý người dùng/quyền hạn & gói cước/tài chính).',
            ],
          },
          techFocus: ['RBAC Permissions (6)', 'AdminUsers (9)', 'AdminDashboard (7)', 'Google Play API', 'Web Admin'],
        },
        {
          id: 'payments-subs',
          label: {
            en: 'Payments & Subscriptions',
            vi: 'Thanh toán & Gói Premium',
          },
          summary: {
            en: 'Designed dual payment pipelines (automated PayOS + manual bank transfer) supporting subscription monetization and promo campaigns.',
            vi: 'Thiết kế song song 2 luồng thanh toán (PayOS tự động & chuyển khoản duyệt tay) cho mô hình gói Premium và mã giảm giá.',
          },
          highlights: {
            en: [
              'Integrated PayOS Payment Gateway with automated checkout creation and webhook verification for real-time Premium subscription activation.',
              'Built ManualPaymentService & ManualPaymentController (5 endpoints) for bank transfer submissions with admin alerts and approval/rejection workflows.',
              'Implemented SubscriptionsController (5 endpoints), AdminSubscriptionsController / AdminPremiumSubscriptionsController (9 endpoints), and CouponService / AdminCouponsController (5 endpoints) for full plan & promo lifecycle management.',
            ],
            vi: [
              'Tích hợp cổng thanh toán PayOS kèm xử lý Webhook xác thực giao dịch và kích hoạt gói Premium tự động.',
              'Xây dựng ManualPaymentService & ManualPaymentController (5 endpoints) cho phép gửi minh chứng chuyển khoản và Admin duyệt/từ chối kèm thông báo.',
              'Triển khai SubscriptionsController (5 endpoints), AdminSubscriptionsController / AdminPremiumSubscriptionsController (9 endpoints) và CouponService / AdminCouponsController (5 endpoints) quản lý trọn vòng đời gói cước & mã giảm giá.',
            ],
          },
          techFocus: ['PayOS SDK & Webhook', 'Manual Bank Transfer', 'Subscriptions & Plans', 'Coupon Engine'],
        },
      ],
    },
  ],
  skills: [
    {
      id: 'backend',
      title: {
        en: 'Backend & Software Architecture',
        vi: 'Phát triển Backend & Kiến trúc',
      },
      description: {
        en: 'Building maintainable .NET backend APIs grounded in clean architecture and design principles.',
        vi: 'Xây dựng RESTful API trên nền tảng .NET với kiến trúc phân tầng rõ ràng, dễ bảo trì và mở rộng.',
      },
      coreItems: ['C#', '.NET 8', 'ASP.NET Core Web API', 'Minimal API', 'Clean Architecture'],
      supportingItems: [
        '3-Tier Architecture',
        'OOP & SOLID',
        'Clean Code',
        'CQRS / MediatR',
        'Repository Pattern',
        'Dependency Injection (DI)',
        'RESTful API',
        'Authentication & Authorization',
        'FluentValidation',
      ],
    },
    {
      id: 'database',
      title: {
        en: 'Database & Concurrency',
        vi: 'Cơ sở dữ liệu & Xử lý Đồng thời',
      },
      description: {
        en: 'Working with relational schemas, query optimization, transactions, and concurrency control.',
        vi: 'Thiết kế dữ liệu quan hệ, truy vấn LINQ/SQL, đánh chỉ mục và kiểm soát đồng thời trong giao dịch.',
      },
      coreItems: ['PostgreSQL 16', 'SQL Server', 'Entity Framework Core 8', 'LINQ', 'SQL Queries'],
      supportingItems: [
        'Database Indexing',
        'Transactions',
        'Database Concurrency',
        'PostgreSQL Advisory Locks',
        'Row Locks (FOR UPDATE)',
        'ConcurrencyToken',
      ],
    },
    {
      id: 'integrations',
      title: {
        en: 'Integrations & Realtime',
        vi: 'Tích hợp & Realtime',
      },
      description: {
        en: 'Integrating payment gateways, cloud storage, push notifications, and real-time SignalR channels.',
        vi: 'Tích hợp cổng thanh toán, lưu trữ đám mây, thông báo đa kênh và đồng bộ thời gian thực.',
      },
      coreItems: ['VNPay', 'PayOS Webhooks', 'SignalR', 'Cloudflare R2', 'AWS S3'],
      supportingItems: [
        'Firebase Admin (FCM)',
        'Google OAuth',
        'Resend Email',
        'AndroidPublisher API',
        'JWT & Refresh Token Rotation',
      ],
    },
    {
      id: 'devops-cloud',
      title: {
        en: 'Testing & Deployment',
        vi: 'Kiểm thử & Triển khai',
      },
      description: {
        en: 'Automated backend testing with xUnit, Git collaboration workflows, and Docker deployment on Linux Cloud VPS.',
        vi: 'Kiểm thử tự động với xUnit, quy trình làm việc nhóm qua Git và triển khai Docker trên Linux Cloud VPS.',
      },
      coreItems: ['xUnit (Unit & Integration Testing)', 'Docker & Docker Compose', 'Linux Cloud VPS'],
      supportingItems: [
        'Git, Git Flow & Pull Request',
        'Nginx & Caddy',
        'GitHub Actions (Basic CI/CD)',
        'Swagger / OpenAPI',
      ],
    },
    {
      id: 'testing',
      title: {
        en: 'Additional Skills & Collaboration',
        vi: 'Kỹ năng Bổ trợ & Phối hợp Nhóm',
      },
      description: {
        en: 'Frontend API integration experience and Agile/Scrum collaboration across Backend, Frontend, and Mobile teams.',
        vi: 'Kinh nghiệm phối hợp tích hợp API phía Frontend và làm việc nhóm theo quy trình Agile/Scrum.',
      },
      coreItems: ['React 18', 'TypeScript', 'Axios', 'TanStack Query'],
      supportingItems: [
        'Agile / Scrum',
        'API Contract & Setup Docs',
        'Cross-Team FE/Mobile Integration',
        'Sprint Review & Demo',
      ],
    },
  ],
  milestones: [
    {
      id: 'sep490',
      period: '09/2026 – 12/2026',
      title: {
        en: 'HR Connect — Capstone Project (SEP490)',
        vi: 'HR Connect — Đồ án Tốt nghiệp (SEP490)',
      },
      organization: {
        en: 'FPT University • 5-Member Engineering Team',
        vi: 'Đại học FPT • Nhóm 5 thành viên',
      },
      description: {
        en: 'Participated in developing the Clean Architecture & CQRS backend, multi-role authentication, Cloudflare R2 storage, duplicate submission prevention with PostgreSQL Advisory Locks, xUnit test suite contributions, and Docker deployment on Linux Cloud VPS (520+ non-merge commits).',
        vi: 'Tham gia phát triển Backend theo Clean Architecture & CQRS, xác thực đa vai trò, lưu trữ Cloudflare R2, cơ chế ngăn chặn hồ sơ trùng lặp với PostgreSQL Advisory Locks, đóng góp vào bộ kiểm thử xUnit và trực tiếp tham gia triển khai Docker trên Linux Cloud VPS (520+ commits code thực).',
      },
      tags: ['.NET 8', 'CQRS', 'PostgreSQL', 'xUnit', 'Docker & VPS'],
    },
    {
      id: 'exe201',
      period: '05/2026 – 08/2026',
      title: {
        en: 'V-Closet — Startup Project (EXE201)',
        vi: 'V-Closet — Dự án Khởi nghiệp (EXE201)',
      },
      organization: {
        en: 'FPT University • Startup Product Team',
        vi: 'Đại học FPT • Nhóm Khởi nghiệp',
      },
      description: {
        en: 'Acted as Lead Backend Developer (#1 contributor with 95+ non-merge commits) for a 29-controller / 167-endpoint platform serving Mobile App & Admin Web. Built Clean Architecture + PostgreSQL v3.0 setup, Docker deployment on Viettel Cloud VPS, PayOS/manual billing, RBAC & Admin Dashboard, and SignalR/FCM/Resend notifications.',
        vi: 'Đảm nhiệm Lead Backend Developer (#1 contributor với 95+ commits code thực) cho hệ thống 29 controllers / 167 REST endpoints phục vụ Mobile App & Web Admin. Thiết kế Clean Architecture + PostgreSQL v3.0, triển khai Docker trên Viettel Cloud VPS, thanh toán PayOS/chuyển khoản, RBAC & Admin Dashboard và thông báo SignalR/FCM/Resend.',
      },
      tags: ['ASP.NET Core 8', 'PayOS', 'SignalR', 'Firebase FCM', 'Google OAuth'],
    },
    {
      id: 'fsoft-ojt',
      period: '09/2025 – 12/2025',
      title: {
        en: 'Software Developer Intern (OJT — .NET Track)',
        vi: 'Thực tập sinh Phát triển Phần mềm (OJT — Chương trình .NET)',
      },
      organization: {
        en: 'FPT Software (HCM) • HematologyLab Project Team',
        vi: 'FPT Software (TP.HCM) • Nhóm dự án HematologyLab',
      },
      description: {
        en: 'Completed a 4-month enterprise OJT internship in the .NET track on the HematologyLab microservices platform (48 commits), joining regular Sprint Reviews and feature demos with FPT Software mentors. Integrated Authentication & IAM APIs (JWT token attachment, email confirmation, role synchronization, RBAC Permission Dashboard) and built Admin Patient/Staff CRUD & role-assignment flows in React 18 + TypeScript + Axios.',
        vi: 'Hoàn thành kỳ thực tập doanh nghiệp 4 tháng thuộc chương trình .NET trên nền tảng microservices HematologyLab (48 commits), tham gia Sprint Review và demo tính năng định kỳ cùng mentor FPT Software. Trực tiếp tích hợp API Authentication & IAM (gắn JWT token, xác nhận email, đồng bộ vai trò, Permission Dashboard) và xây dựng các luồng quản trị Bệnh nhân/Nhân sự (AdminPatientService, AdminStaffService) bằng React 18 + TypeScript + Axios.',
      },
      tags: ['FPT Software OJT', 'React 18 & TypeScript', 'IAM & RBAC Integration', 'Axios & TanStack Query', 'GitLab CI/Flow'],
    },
  ],
  certifications: [
    {
      id: 'sdlc-umn',
      title: 'Software Development Lifecycle Specialization',
      issuer: 'University of Minnesota',
      date: '01/2025',
      focus: {
        en: 'Agile, Lean & Engineering Practices for Quality Software',
        vi: 'Agile, Lean & Thực hành Kỹ thuật Đảm bảo Chất lượng Phần mềm',
      },
      verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/UTKVBTU0NE6S',
    },
    {
      id: 'pm-uci',
      title: 'Project Management Principles and Practices Specialization',
      issuer: 'University of California, Irvine',
      date: '01/2026',
      focus: {
        en: 'Project Planning, Scheduling & Risk Management',
        vi: 'Lập kế hoạch, Quản lý Tiến độ & Rủi ro Dự án',
      },
      verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/2G33Q4YLW8F2',
    },
    {
      id: 'ceet-certnexus',
      title: 'Certified Ethical Emerging Technologist',
      issuer: 'CertNexus',
      date: '05/2026',
      focus: {
        en: 'Professional Certificate • Data-Driven & AI Risk Governance',
        vi: 'Professional Certificate • Quản trị Rủi ro Dữ liệu & AI',
      },
      verifyUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/FTRD32YJA6TC',
    },
  ],
};
