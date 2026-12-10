# SOFTWARE REQUIREMENT SPECIFICATION (SRS)
## ONLINE BANKING MANAGEMENT SYSTEM
**SUBJECT:** OBJECT ORIENTED ANALYSIS AND SOFTWARE ENGINEERING (OOASE)

---

### 4.1 INTRODUCTION
The Online Banking Management System is a comprehensive web-based application designed to facilitate secure, digital banking transactions for customers and administrative oversight for bank officials.

### 4.2 PROJECT OVERVIEW
The system replaces physical bank branch visits with web operations, enabling customers to check balances, transfer funds, deposit/withdraw money, manage beneficiaries, and inspect real-time transaction ledgers.

### 4.3 PROBLEM STATEMENT
Conventional manual banking requires physical presence, long queue times, paper receipts, and delayed account balance reconciliations.

### 4.4 EXISTING SYSTEM
Traditional branch banking or legacy systems reliant on manual teller entries, paper ledgers, and centralized batch processing at the end of business hours.

### 4.5 LIMITATIONS OF EXISTING SYSTEM
- High operational delays and branch dependency.
- Human data entry errors and vulnerability to fraud.
- Absence of real-time 24/7 transaction tracking.

### 4.6 PROPOSED SYSTEM
An OOAD-guided web application built on Node.js, Express.js, React.js, and MongoDB. The system enforces role-based access control, cryptographic password security, and real-time transaction validation.

### 4.7 OBJECTIVES
- Provide 24/7 self-service online banking capabilities.
- Ensure strict transactional integrity and balance checks.
- Deliver administrative controls to monitor transactions and manage accounts.

### 4.8 SCOPE
Covers core retail banking functions including Customer Registration, Authentication, Balance Enquiry, Money Transfer, Deposit, Withdrawal, Beneficiary Management, Notification Alerts, Admin Control, and Audit Logging.

### 4.9 FUNCTIONAL REQUIREMENTS
- **FR1 – User Registration:** Self-registration for new customers with unique email validation.
- **FR2 – User Login:** Secure login with JWT token issuance.
- **FR3 – User Authentication:** Password comparison using bcrypt hashing.
- **FR4 – Account Management:** Automated creation and assignment of Savings bank accounts.
- **FR5 – Balance Enquiry:** Real-time checking of current account balances.
- **FR6 – Money Transfer:** Instant intra-bank and inter-bank fund transfers with beneficiary verification.
- **FR7 – Deposit Money:** Credit funds directly to target bank accounts.
- **FR8 – Withdraw Money:** Cash debit operations with balance verification.
- **FR9 – Beneficiary Management:** Add, update, view, and delete saved payees.
- **FR10 – Transaction History:** Queryable ledger with search and filtering capabilities.
- **FR11 – Notification Management:** Automated alerts for transactions and security events.
- **FR12 – Profile Management:** Customer personal information updates.
- **FR13 – Password Management:** Secure password change functionality.
- **FR14 – Admin Customer Management:** View, block, and unblock customer profiles.
- **FR15 – Admin Account Management:** View and freeze/activate individual bank accounts.
- **FR16 – Transaction Monitoring:** Real-time administrative surveillance of system transactions.
- **FR17 – Account Blocking/Unblocking:** Instant restriction enforcement.
- **FR18 – Report Generation:** System-wide operational and financial summaries.

### 4.10 NON-FUNCTIONAL REQUIREMENTS
- **Security:** JWT authentication, bcrypt password encryption, role-based protection.
- **Performance:** Response times under 500ms for API requests.
- **Reliability:** ACQUIRE balance consistency before transaction completion.
- **Availability:** 99.9% uptime architecture.
- **Usability:** Clean, intuitive, non-cluttered professional UI.
- **Maintainability:** Layered architecture and SOLID design patterns.

### 4.11 USER REQUIREMENTS
Customers require simple login, quick transfers, clear transaction history, and instant alerts.

### 4.12 SYSTEM REQUIREMENTS
- Node.js runtime environment (v18+)
- MongoDB database (local or Mongo Memory Server)
- React 18 single page application

### 4.13 HARDWARE REQUIREMENTS
- Processor: Dual Core 2.0 GHz or higher
- RAM: 4 GB minimum
- Storage: 500 MB free space

### 4.14 SOFTWARE REQUIREMENTS
- Frontend: React.js, HTML5, CSS3, JavaScript ES6+
- Backend: Node.js, Express.js
- Database: MongoDB + Mongoose ODM
- API Testing: Postman
- UML Design: ArgoUML / PlantUML

### 4.15 SECURITY REQUIREMENTS
- Cryptographic password hashing (`bcryptjs`).
- Statutory JWT session verification.
- Audit logging for administrative oversight.

### 4.16 ASSUMPTIONS
- Users possess active internet connections and web browsers.
- Account numbers generated are unique 12-digit numeric sequences.

### 4.17 CONSTRAINTS
- Prototype scope limited to single-bank demonstration without live payment gateways.
- Database constrained strictly to MongoDB (No SQL).
