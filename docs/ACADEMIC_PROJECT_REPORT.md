# ACADEMIC PROJECT REPORT
## ONLINE BANKING MANAGEMENT SYSTEM
**SUBJECT:** OBJECT ORIENTED ANALYSIS AND SOFTWARE ENGINEERING (OOASE)  
**PROJECT TYPE:** Academic Web Application + OOAD Project  

---

### TITLE PAGE
* **Project Title:** ONLINE BANKING MANAGEMENT SYSTEM
* **Subject:** Object Oriented Analysis and Software Engineering
* **Department:** Computer Science & Software Engineering
* **Academic Year:** 2024–2026

---

### 1. ABSTRACT
The Online Banking Management System is a modern, responsive web application engineered to enable secure digital banking operations for customers and comprehensive administrative management for bank personnel. Built following Object-Oriented Analysis and Design (OOAD) principles, the application utilizes Node.js, Express.js, React.js, and MongoDB. The system enforces strict consistency across requirements analysis, UML modeling, database schema design, REST APIs, security middleware, and Jira project tracking.

---

### 2. INTRODUCTION
Digital banking has shifted financial management from physical branch visits to instant 24/7 web platforms. This project delivers a robust academic prototype demonstrating real-world banking operations, including customer onboarding, authentication, balance enquiries, fund transfers, deposits, withdrawals, beneficiary tracking, notifications, administrative controls, and security auditing.

---

### 3. PROBLEM STATEMENT
Traditional banking requires physical branch visits, paper ledgers, and manual teller processing, leading to long queues, operational delays, human error, and lack of real-time balance visibility.

---

### 4. EXISTING SYSTEM
Legacy banking relies on manual ledger entries, physical forms, paper passbooks, and delayed batch processing at business end-of-day.

---

### 5. PROPOSED SYSTEM
An online web platform built using a layered architecture: React.js presentation layer, Express REST API business logic layer, Mongoose ODM data access layer, and MongoDB database layer.

---

### 6. OBJECTIVES
- Provide 24/7 secure customer access to banking operations.
- Enforce transactional balance validation and atomic money transfer processing.
- Provide administrative oversight for monitoring transactions, managing customers, and freezing/unblocking accounts.

---

### 7. SCOPE
Covers retail banking functions for Customer and Administrator actors, strictly bounded to intra-bank and inter-bank prototype operations using MongoDB.

---

### 8. REQUIREMENTS ANALYSIS
Includes comprehensive non-functional, operational, security, and hardware/software specifications.

---

### 9. FUNCTIONAL REQUIREMENTS
- **FR1 – User Registration:** Self-registration for new customers.
- **FR2 – User Login:** Authentication via credentials.
- **FR3 – User Authentication:** Cryptographic verification using JWT and bcrypt.
- **FR4 – Account Management:** Automated generation of savings accounts.
- **FR5 – Balance Enquiry:** Real-time checking of available balance.
- **FR6 – Money Transfer:** Fund transfer to saved beneficiaries or external accounts.
- **FR7 – Deposit Money:** Credit cash into target accounts.
- **FR8 – Withdraw Money:** Debit cash with balance checks.
- **FR9 – Beneficiary Management:** Add, update, view, and delete saved payees.
- **FR10 – Transaction History:** Filterable and searchable transaction ledger.
- **FR11 – Notification Management:** Alerts for transactions and security updates.
- **FR12 – Profile Management:** Customer information updates.
- **FR13 – Password Management:** Secure password change mechanism.
- **FR14 – Admin Customer Management:** View, block, and unblock customer access.
- **FR15 – Admin Account Management:** View, freeze, and activate bank accounts.
- **FR16 – Transaction Monitoring:** Real-time administrative surveillance of system transactions.
- **FR17 – Account Blocking and Unblocking:** Immediate administrative restriction.
- **FR18 – Report Generation:** System-wide operational summaries.

---

### 10. NON-FUNCTIONAL REQUIREMENTS
- **Security:** JWT token protection, bcrypt password hashing, role-based access.
- **Performance:** Response times under 500ms.
- **Reliability:** Atomic transaction processing.
- **Availability:** 99.9% uptime architecture.
- **Usability:** Clean, minimalist, professional UI design.

---

### 11. SYSTEM ARCHITECTURE
Layered Architecture:
`Presentation Layer (React)` → `API Layer (Express REST)` → `Business Logic Layer (Services)` → `Data Access Layer (Mongoose)` → `Database (MongoDB)`

---

### 12. USE CASE DIAGRAM
Actors: Customer, Administrator. Uses `<<include>>` for Auth, Beneficiary Validation, Balance Check, and Balance Update.

---

### 13. CLASS DIAGRAM
Classes: `User`, `Customer`, `Administrator`, `BankAccount`, `Transaction`, `Beneficiary`, `Notification`, `Authentication`, `Bank`, `Report`, `AuditLog`.

---

### 14. SEQUENCE DIAGRAMS
Covers Customer Login, Money Transfer, Deposit Money, Withdraw Money, View Transaction History, and Admin Block Account.

---

### 15. ACTIVITY DIAGRAM
Money Transfer Flowchart including Initial Node, Action Nodes, Decision Nodes (Is Balance Sufficient?), and Final Nodes.

---

### 16. STATE CHART DIAGRAM
Bank Account States: `New` → `Active` ↔ `Transaction Processing`, `Active` ↔ `Suspended`, `Active` ↔ `Blocked`, `Active` → `Closed`.

---

### 17. COMPONENT DIAGRAM
React Frontend Components → Express REST API Controller Middleware → Backend Services (Factory, Observer) → Mongoose ODM → MongoDB Database.

---

### 18. DEPLOYMENT DIAGRAM
Customer/Admin Browsers → Internet → NGINX Web Server → Node.js Application Server (Port 5000) → MongoDB Server (Port 27017).

---

### 19. OBJECT-ORIENTED CONCEPTS
- **Encapsulation:** Private attributes in `BankAccount` accessed via `hasSufficientBalance()` and pre-save bcrypt hashing in `User`.
- **Inheritance:** `Customer` and `Administrator` extend base `User` properties.
- **Polymorphism:** `TransactionFactory` creates polymorphic subclasses (`TransferTransaction`, `DepositTransaction`, `WithdrawalTransaction`).
- **Abstraction:** API service layer abstracts database queries from controller logic.
- **Association:** `Customer` associated with `BankAccount`, `Beneficiary`, `Transaction`.
- **Aggregation:** `Customer` aggregates `Beneficiary` objects.
- **Composition:** `Transaction` contains specific transactional processing data.

---

### 20. DESIGN PATTERNS
1. **Singleton Pattern:** Implemented in `config/db.js` for MongoDB connection pooling.
2. **Factory Pattern:** Implemented in `services/transactionFactory.js` for creating polymorphic transactions.
3. **Observer Pattern:** Implemented in `services/notificationObserver.js` for emitting in-app notification alerts upon transaction events.

---

### 21. DATABASE DESIGN
MongoDB `onlineBankingDB` Collections: `users`, `customers`, `administrators`, `bankAccounts`, `beneficiaries`, `transactions`, `notifications`, `auditLogs`.

---

### 22. UI/UX DESIGN
Clean, minimal, modern, trustworthy navy/light-gray palette with responsive sidebar navigation and accessible card widgets.

---

### 23. IMPLEMENTATION
Node.js Express backend and React.js frontend with Lucide icons.

---

### 24. API DOCUMENTATION
Includes 24 REST endpoints covering Auth, Customer, Accounts, Transactions, Beneficiaries, Notifications, and Admin routes.

---

### 25. POSTMAN TESTING
Postman JSON collection created in `postman/banking-api-collection.json` containing 24 test requests with expected status codes.

---

### 26. TEST CASES
25 Test Cases (TC001 to TC025) covering Unit, Integration, System, API, Security, and UAT.

---

### 27. JIRA PROJECT MANAGEMENT
8 Epics and 20 User Stories (US01 to US20) mapped with story points and acceptance criteria.

---

### 28. RESULTS
All customer and administrative modules function as specified with zero SQL dependency.

---

### 29. ADVANTAGES
- Instant 24/7 digital banking access.
- Reduced manual branch workload.
- Real-time balance and transaction tracking.
- Centralized administrative monitoring and security audit logs.

---

### 30. LIMITATIONS
- Academic prototype with mock payment processing.
- No live payment gateway or external UPI integration.

---

### 31. FUTURE ENHANCEMENTS
- Native Mobile App (React Native).
- UPI & QR Code Integration.
- Multi-Factor Authentication (MFA) & Biometrics.
- AI-based Fraud Detection.

---

### 32. CONCLUSION
The Online Banking Management System fulfills all OOAD academic requirements, offering a seamless, professional, and viva-friendly system.

---

### 33. REFERENCES
- Pressman, R. S., *Software Engineering: A Practitioner's Approach*.
- Fowler, M., *UML Distilled: A Brief Guide to the Standard Object Modeling Language*.
- MongoDB & Mongoose Official Documentation.
- React.js & Node.js Official Guides.
