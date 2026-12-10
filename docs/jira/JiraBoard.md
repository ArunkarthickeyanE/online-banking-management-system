# JIRA PROJECT MANAGEMENT & USER STORIES
## ONLINE BANKING MANAGEMENT SYSTEM
**SUBJECT:** OBJECT ORIENTED ANALYSIS AND SOFTWARE ENGINEERING (OOASE)

---

### JIRA EPICS OVERVIEW

- **EPIC 1:** Authentication & User Identity Management
- **EPIC 2:** Customer Profile & Settings
- **EPIC 3:** Bank Account & Balance Management
- **EPIC 4:** Transaction & Money Transfer Engine
- **EPIC 5:** Beneficiary & Payee Management
- **EPIC 6:** Notification & Alert System
- **EPIC 7:** Administrative Oversight & Security Control
- **EPIC 8:** System Testing & Audit Logging

---

### DETAILED USER STORIES & ACCEPTANCE CRITERIA

#### US01: Customer Registration
* **Story:** As a customer, I want to register so that I can access online banking services.
* **Acceptance Criteria:**
  - System collects Name, Email, Phone, Address, and Password.
  - Email must be unique. Password hashed with bcrypt.
  - Automatically generates 12-digit savings account with initial ₹50,000 balance.
* **Story Points:** 5 | **Priority:** High

#### US02: Secure User Login
* **Story:** As a user, I want to login securely so that I can access my personalized banking portal.
* **Acceptance Criteria:**
  - Validates email and bcrypt password match.
  - Returns JWT token upon success.
  - Rejects blocked users with explanatory error.
* **Story Points:** 3 | **Priority:** High

#### US03: View Dashboard & Account Balance
* **Story:** As a customer, I want to check my account balance so that I know my available funds.
* **Acceptance Criteria:**
  - Displays primary account number, account type, and real-time available balance.
  - Provides show/hide balance toggle button.
* **Story Points:** 3 | **Priority:** High

#### US04: Intra-bank & Inter-bank Money Transfer
* **Story:** As a customer, I want to transfer money so that I can send funds to another account.
* **Acceptance Criteria:**
  - Allows selecting saved beneficiary or typing receiver account number.
  - Enforces balance validation before executing transfer.
  - Atomically debits sender and credits receiver.
* **Story Points:** 8 | **Priority:** Critical

#### US05: Deposit Money
* **Story:** As a customer, I want to deposit funds into my account so that my balance increases.
* **Acceptance Criteria:**
  - Validates positive deposit amount.
  - Generates DEPOSIT transaction receipt record.
* **Story Points:** 3 | **Priority:** Medium

#### US06: Withdraw Money
* **Story:** As a customer, I want to withdraw money so that I can debit my account.
* **Acceptance Criteria:**
  - Checks if balance is sufficient.
  - Debits balance and logs WITHDRAWAL transaction.
* **Story Points:** 3 | **Priority:** Medium

#### US07: Add Beneficiary
* **Story:** As a customer, I want to save beneficiaries so that I can quickly transfer money to them.
* **Acceptance Criteria:**
  - Accepts Name, Account Number, Bank Name, and IFSC Code.
  - Prevents duplicate payee additions for the same account.
* **Story Points:** 5 | **Priority:** High

#### US08: Remove Beneficiary
* **Story:** As a customer, I want to delete a beneficiary so that I can clean up my payee list.
* **Acceptance Criteria:**
  - Deletes payee record upon customer confirmation.
* **Story Points:** 2 | **Priority:** Low

#### US09: Transaction History & Search
* **Story:** As a customer, I want to view my transaction history so that I can track past expenses and deposits.
* **Acceptance Criteria:**
  - Displays searchable table of all transactions.
  - Allows filtering by transaction type (Transfer, Deposit, Withdrawal).
* **Story Points:** 5 | **Priority:** High

#### US10: Notifications & Security Alerts
* **Story:** As a customer, I want to receive notifications so that I am alerted about account changes.
* **Acceptance Criteria:**
  - Generates notifications for transfers, deposits, and security events.
  - Allows marking notifications as read.
* **Story Points:** 3 | **Priority:** Medium

#### US11: Profile Update
* **Story:** As a customer, I want to update my profile so that my phone and address remain current.
* **Acceptance Criteria:**
  - Allows updating Name, Phone, and Address.
  - Keeps email and customer ID immutable.
* **Story Points:** 2 | **Priority:** Medium

#### US12: Password Change
* **Story:** As a customer, I want to change my password so that I can secure my account.
* **Acceptance Criteria:**
  - Requires verifying current password before accepting new password.
* **Story Points:** 3 | **Priority:** High

#### US13: Admin Customer Management
* **Story:** As an admin, I want to view all customers so that I can manage user accounts.
* **Acceptance Criteria:**
  - Table renders all registered customers, contact info, and status.
* **Story Points:** 5 | **Priority:** High

#### US14: Admin Block / Unblock Account
* **Story:** As an admin, I want to block an account so that suspicious accounts can be restricted.
* **Acceptance Criteria:**
  - Updates customer and bank account status to "Blocked".
  - Instantly revokes login access and transaction capabilities.
* **Story Points:** 5 | **Priority:** Critical

#### US15: Admin Transaction Monitoring
* **Story:** As an admin, I want to monitor all transactions so that I can detect anomalies.
* **Acceptance Criteria:**
  - Live feed of system-wide transactions across all accounts.
* **Story Points:** 5 | **Priority:** High

#### US16: Admin Report Generation
* **Story:** As an admin, I want to view operational reports so that I can analyze system performance.
* **Acceptance Criteria:**
  - Summarizes total customers, active accounts, blocked accounts, and total volume transacted.
* **Story Points:** 5 | **Priority:** Medium

#### US17: System Audit Logging
* **Story:** As an admin, I want audit logs so that system security can be reviewed.
* **Acceptance Criteria:**
  - Captures action, user ID, IP address, and timestamp for all critical events.
* **Story Points:** 3 | **Priority:** High

#### US18: Unit & Integration Testing
* **Story:** As a developer, I want to run unit tests so that software quality is verified.
* **Story Points:** 5 | **Priority:** High

#### US19: Postman API Test Suite
* **Story:** As a QA engineer, I want Postman collections so that REST APIs can be regression tested.
* **Story Points:** 3 | **Priority:** High

#### US20: Documentation & Viva Preparation
* **Story:** As a student, I want complete OOAD documentation so that I can present the project in my college viva.
* **Story Points:** 5 | **Priority:** High
