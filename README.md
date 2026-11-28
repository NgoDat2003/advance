# Backend & System Design Learning Workspace

> Không gian học tập, thực hành và tài liệu nghiên cứu chuyên sâu về **Backend Internals, System Design, Concurrency & Microservices Architecture**.

---

## 📌 Danh Mục Các Khóa Học

Toàn bộ tài liệu (`Tài Liệu/`) và báo cáo thực hành (`reports/`) được phân tách riêng biệt theo từng khóa học để đảm bảo tính ngăn nắp và khả năng mở rộng:

### 1. Advanced Backend (Giáo Trình Cũ)
- 🗺️ **Tổng quan & Bảng map 16 chuyên đề**: [`TONG_QUAN_KHOA_HOC_ADVANCED_BACKEND.md`](./TONG_QUAN_KHOA_HOC_ADVANCED_BACKEND.md)
- 📚 **Tài liệu học tập (15 PDF & Markdown kèm assets)**: `Tài Liệu/advanced_backend/`
- 🔬 **Mã nguồn Labs thực hành (PostgreSQL, Redis, Architecture & Networking)**: `labs/lesson-02-caching/`, `labs/lesson-03-index/`, `labs/lesson-04-codebase-structure/`, `labs/lesson-05-networking/`, `labs/lesson-06-redis/` (redis-cli), `labs/lesson-07-data-modeling/` (SQL chạy bằng DBX), `labs/lesson-12-transaction/`, `labs/lesson-14-locking/`
- 📊 **Teacher Guides & Báo cáo chuyên sâu**: `reports/advanced_backend/`
- 📝 **Cheat Sheets ôn phỏng vấn cô đọng**: `summaries/` (`01-rest-api-design.md`, `04-codebase-structure.md`, `05-networking.md`)

### 2. Khóa 3. Khóa Học System Design Highly Concurrent Systems Cùng Roninhub
- 📚 **Tài liệu học tập (10 PDF & Markdown kèm assets)**: `Tài Liệu/Khóa 3. Khóa Học System Design Highly Concurrent Systems Cùng Roninhub/`
  1. `01. System Design- In-Depth Understanding.pdf / .md`
  2. `02. Design Principles & Estimation.pdf / .md`
  3. `03. Database.pdf / .md`
  4. `04. Caching.pdf / .md`
  5. `05. Communication.pdf / .md`
  6. `06. Microservices.pdf / .md`
  7. `07. DSA.pdf / .md`
  8. `08. URL Shortener.pdf / .md`
  9. `09. Design a Microblogging System (Threads).pdf / .md`
  10. `master-software-architecture.pdf / .md`
- 🔬 **Mã nguồn Labs thực hành (Redis 7.2.3 & PostgreSQL 16)**: `labs/k2-lesson-04-caching/`
- 📊 **Thư mục báo cáo & Guides**: `reports/Khóa 3. Khóa Học System Design Highly Concurrent Systems Cùng Roninhub/` (`k2_lesson_04_caching_teacher_guide.html`)

### 3. Khóa 4. Khóa Học Kafka Nâng Cao 2025 – Ứng Dụng Trong System Design Và Microservices Cùng Roninhub
- 📚 **Tài liệu học tập (13 PDF & Markdown kèm assets)**: `Tài Liệu/Khóa 4. Khóa Học Kafka Nâng Cao 2025 – Ứng Dụng Trong System Design Và Microservices Cùng Roninhub/`
  1. `Kafka Introduction.pdf / .md`
  2. `Why Kafka..pdf / .md`
  3. `Core Concepts.pdf / .md`
  4. `Producer.pdf / .md`
  5. `Serialization.pdf / .md`
  6. `Liveness.pdf / .md`
  7. `Group Membership & Partition Assignment.pdf / .md`
  8. `Message Broker.pdf / .md`
  9. `Problems & Patterns.pdf / .md`
  10. `Fraud Detection System.pdf / .md`
  11. `CCDAK Knowledge Domains.pdf / .md`
  12. `CCDAK Exam.pdf / .md`
  13. `CCDAK Exam_2.pdf / .md`
- 📊 **Thư mục báo cáo & Guides**: `reports/Khóa 4. Khóa Học Kafka Nâng Cao 2025 – Ứng Dụng Trong System Design Và Microservices Cùng Roninhub/`

---

## 📂 Cấu Trúc Tổng Thể Thư Mục

```text
advance-be/
├── README.md
├── TONG_QUAN_KHOA_HOC_ADVANCED_BACKEND.md
├── BAO_CAO_LO_TRINH_DEVOPS_DOKPLOY.md
├── AGENTS.md
├── convert_pdf_to_md.py
├── Tài Liệu/
│   ├── advanced_backend/
│   │   ├── 1. REST API Design.pdf / .md
│   │   ├── ...
│   │   └── assets/
│   ├── Khóa 3. Khóa Học System Design Highly Concurrent Systems Cùng Roninhub/
│   │   ├── 01. System Design- In-Depth Understanding.pdf / .md
│   │   ├── ... (10 chuyên đề)
│   │   └── assets/
│   └── Khóa 4. Khóa Học Kafka Nâng Cao 2025 – Ứng Dụng Trong System Design Và Microservices Cùng Roninhub/
│       ├── Kafka Introduction.pdf / .md
│       ├── ... (13 chuyên đề)
│       └── assets/
├── reports/
│   ├── advanced_backend/
│   │   ├── lesson_02_caching_teacher_guide.html
│   │   ├── lesson_03_index_teacher_guide.html
│   │   ├── lesson_04_codebase_structure_teacher_guide.html
│   │   ├── lesson_05_networking_teacher_guide.html
│   │   ├── lesson_06_redis_teacher_guide.html
│   │   ├── lesson_07_data_modeling_teacher_guide.html
│   │   ├── lesson_12_transaction_teacher_guide.html
│   │   ├── lesson_14_locking_teacher_guide.html
│   │   └── ...
│   ├── Khóa 3. Khóa Học System Design Highly Concurrent Systems Cùng Roninhub/
│   │   └── k2_lesson_04_caching_teacher_guide.html
│   └── Khóa 4. Khóa Học Kafka Nâng Cao 2025 – Ứng Dụng Trong System Design Và Microservices Cùng Roninhub/
├── summaries/
│   ├── 01-rest-api-design.md
│   ├── 04-codebase-structure.md
│   └── 05-networking.md
└── labs/
    ├── k2-lesson-04-caching/
    ├── lesson-02-caching/
    ├── lesson-03-index/
    ├── lesson-04-codebase-structure/
    ├── lesson-05-networking/
    ├── lesson-06-redis/
    ├── lesson-07-data-modeling/
    ├── lesson-12-transaction/
    └── lesson-14-locking/
