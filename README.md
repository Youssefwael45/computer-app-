# 🛡️ Cypher Admin Prototype: Bug Bounty Platform (Node.js + MySQL)

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)
![Postman](https://img.shields.io/badge/Postman-FF6C37?logo=postman&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

An early full-stack prototype of the admin side of **Cypher**, a bug bounty platform.
It was built as a course project to design and test the data model.
The final Cypher graduation project was later built with FastAPI, React, PostgreSQL, Redis and Supabase.
On the platform, organizations publish security programs and researchers submit vulnerability reports. Staff then triage the reports, and the researchers receive bounties.

The project covers the full stack:
- a **27-table relational MySQL database**
- a **Node.js / Express** API in an MVC style (routes → controllers → DB)
- a **React** dashboard to manage each entity

---

## ✨ Features

- **Organizations:** profile, verification status, contacts and social media links
- **Programs:** reward ranges, policies, visibility, NDA, and in-scope assets
- **Vulnerability reports:** severity, CVSS score, CVE id, steps to reproduce, impact, and status lifecycle
- **Triage:** staff reviewers assess the severity and CVSS score and give a recommendation
- **Bounties and payments:** bounty and bonus amounts, tax deduction, payout status and payment methods
- **Users and auth:** a login endpoint, user CRUD, and user types (researcher / organization / staff)
- **Global search** across entities
- A **Postman collection** with an example request for every endpoint

---

## 🏗️ Architecture

```mermaid
flowchart LR
    A([👤 Admin]) --> FE

    subgraph FE[Frontend · React 19]
        RR[React Router]
        PG[Pages<br/>Dashboard · Users · Organizations · Programs<br/>Vulnerabilities · Triage · Bounties · Payments<br/>Contacts · Social Media · Search]
        RR --> PG
    end

    PG -- "fetch · JSON over HTTP" --> API

    subgraph BE[Backend · Node.js + Express 5]
        API[app.js · CORS · JSON]
        RT[routes/*Routes.js]
        CT[api/*Controller.js]
        DBC[db.js · mysql2]
        API --> RT --> CT --> DBC
    end

    DBC -- "parameterized SQL" --> DB[(MySQL · cypher<br/>27 tables)]
    PM[[Postman collection]] -. tests .-> API
```

---

## 🗄️ Database Design (ERD: core entities)

The full schema has **27 tables**, including negotiations, disclosure requests, audit log, attachments, reputation and teams.
The diagram below shows the main business flow.
The full ERD is in [`Back-End/models/cypher ERD.pdf`](Back-End/models/cypher%20ERD.pdf) and the SQL in [`Back-End/models/cypher V1.6.sql`](Back-End/models/cypher%20V1.6.sql).

```mermaid
erDiagram
    USER ||--o| RESEARCHER : "is a"
    USER ||--o| STAFF : "is a"
    USER ||--o| ORGANIZATION_MEMBER : "is a"
    ORGANIZATION ||--o{ ORGANIZATION_MEMBER : employs
    ORGANIZATION ||--o{ ORGANIZATION_CONTACT : has
    ORGANIZATION ||--o{ ORGANIZATION_SOCIAL_MEDIA : has
    ORGANIZATION ||--o{ PROGRAM : runs
    PROGRAM ||--o{ PROGRAM_SCOPE_ASSET : "defines scope"
    PROGRAM ||--o{ VULNERABILITY_REPORT : receives
    RESEARCHER ||--o{ VULNERABILITY_REPORT : submits
    VULNERABILITY_REPORT ||--o{ TRIAGE : "reviewed in"
    STAFF ||--o{ TRIAGE : performs
    VULNERABILITY_REPORT ||--o{ BOUNTY : earns
    TRIAGE ||--o{ BOUNTY : justifies
    BOUNTY ||--o{ PAYMENT_PAYOUT : "paid via"
    PAYMENT_METHOD ||--o{ PAYMENT_PAYOUT : uses
    RESEARCHER ||--o{ PAYMENT_PAYOUT : receives

    USER {
        int user_id PK
        varchar email
        varchar password_hash
        enum user_type
        enum account_status
        tinyint two_factor_enabled
    }
    RESEARCHER {
        int researcher_id PK,FK
        varchar username
        int reputation_score
        decimal total_earnings
    }
    ORGANIZATION {
        int organization_id PK
        int owner_user_id FK
        varchar name
        varchar industry
        enum verification_status
    }
    PROGRAM {
        int program_id PK
        int organization_id FK
        varchar program_name
        decimal min_reward
        decimal max_reward
        enum status
        enum visibility
    }
    VULNERABILITY_REPORT {
        int report_id PK
        int researcher_id FK
        int program_id FK
        varchar title
        enum severity
        decimal cvss_score
        varchar cve_id
        enum status
    }
    TRIAGE {
        int triage_id PK
        int report_id FK
        int reviewer_id FK
        enum severity_assessed
        decimal cvss_score_assessed
        enum status
    }
    BOUNTY {
        int bounty_id PK
        int report_id FK
        int researcher_id FK
        int program_id FK
        int triage_id FK
        decimal bounty_amount
        enum payment_status
    }
    PAYMENT_PAYOUT {
        int payout_id PK
        int bounty_id FK
        int method_id FK
        decimal amount
        enum payment_status
    }
```

---

## 🔌 REST API

Base URL: `http://localhost:3000/api` (the backend port is set in `oop_server.js`)

| Resource | Endpoint | Methods |
|---|---|---|
| Auth | `/login?email=&password_hash=` | `GET` |
| Users | `/user` | `GET` `POST` `PUT` `DELETE` |
| Organizations | `/organization` | `GET` `POST` `PUT` `DELETE` |
| Organization contacts | `/orgContact` | `GET` `POST` `PUT` `DELETE` |
| Organization social media | `/orgSocialMedia` | `GET` `POST` `PUT` `DELETE` |
| Programs | `/program` | `GET` `POST` `PUT` `DELETE` |
| Vulnerability reports | `/report` | `GET` `POST` `PUT` `DELETE` |
| Triage | `/triage` | `GET` `POST` `PUT` `DELETE` |
| Bounties | `/bounty` | `GET` `POST` `PUT` `DELETE` |
| Payments | `/payment` | `GET` `POST` `PUT` `DELETE` |
| Search | `/search` | `GET` |

To try every request, import [`Back-End/models/cypher.postman_collection.json`](Back-End/models/cypher.postman_collection.json) into Postman.
Example bodies are in `Back-End/models/exmple post for eatch one.txt`.

---

## 🧰 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, React Router 6, CSS |
| Backend | Node.js, Express 5, mysql2, CORS, nodemon |
| Database | MySQL / MariaDB: 27 tables, foreign keys, enums, sample data |
| Tools | Postman, phpMyAdmin / XAMPP, Git |

---

## 📁 Project Structure

```
computer-app-/
├── Back-End/
│   ├── oop_server.js        # Entry point (starts the server)
│   ├── app.js               # Express app, middleware, route mounting
│   ├── db.js                # MySQL connection
│   ├── routes/              # One router per resource
│   ├── api/                 # Controllers (SQL queries + responses)
│   └── models/              # ERD (PDF), SQL schema + seed, Postman collection
├── Front-End/my-project/
│   └── src/
│       ├── pages/           # CRUD pages for every entity + dashboard + login
│       ├── components/      # Layout
│       └── assets/          # Styles, logo
├── PROJECT_OVERVIEW.md
└── STUDY_GUIDE.md
```

---

## 🚀 Getting Started

```bash
# 1. Database
mysql -u root -p -e "CREATE DATABASE cypher;"
mysql -u root -p cypher < "Back-End/models/cypher V1.6.sql"

# 2. Backend   (edit Back-End/db.js with your MySQL credentials)
cd Back-End
npm install
npm start

# 3. Frontend
cd ../Front-End/my-project
npm install
npm start
```

---

## 🛣️ Possible Improvements
- Move DB credentials to `.env`, hash passwords with bcrypt, and switch login to `POST` with JWT
- Add RESTful `/:id` routes and request validation
- Paginate the list endpoints

---

## 👤 Author

**Youssef Wael Mahmoud**
[GitHub @Youssefwael45](https://github.com/Youssefwael45)
