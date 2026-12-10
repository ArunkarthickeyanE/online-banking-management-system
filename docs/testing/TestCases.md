# TEST CASES DOCUMENTATION
## ONLINE BANKING MANAGEMENT SYSTEM
**SUBJECT:** OBJECT ORIENTED ANALYSIS AND SOFTWARE ENGINEERING (OOASE)

---

### TEST STRATEGY OVERVIEW
The Online Banking Management System was subjected to a six-tier testing process:
1. Unit Testing
2. Integration Testing
3. System Testing
4. REST API Testing
5. Security & Access Control Testing
6. User Acceptance Testing (UAT)

---

### COMPREHENSIVE TEST CASE MATRIX

| Test Case ID | Module | Scenario / Description | Input / Test Action | Expected Result | Status |
|---|---|---|---|---|---|
| **TC001** | Auth | Customer Registration | Valid Name, Email, Phone, Password | User created, Customer ID & Account created with ₹50,000 balance | **PASS** |
| **TC002** | Auth | Duplicate Registration | Existing Email (`customer@bank.com`) | Error message: "User with this email already exists" | **PASS** |
| **TC003** | Auth | Customer Login | Valid Email & Password | Auth token generated, redirected to Customer Dashboard | **PASS** |
| **TC004** | Auth | Invalid Password Login | Correct Email, Wrong Password | Error message: "Email or password is incorrect." | **PASS** |
| **TC005** | Account | Balance Enquiry | Click Check Balance / View Account | Display exact available balance (₹50,000.00) | **PASS** |
| **TC006** | Transfer | Valid Money Transfer | Select Beneficiary, Amount ₹5,000 | Sender balance debited, receiver credited, Txn record generated | **PASS** |
| **TC007** | Transfer | Insufficient Balance | Transfer Amount ₹99,999,999 | Error message: "Insufficient balance for this transaction." | **PASS** |
| **TC008** | Transfer | Self Transfer Attempt | Sender Account = Receiver Account | Error message: "Sender and Receiver accounts cannot be identical." | **PASS** |
| **TC009** | Deposit | Cash Deposit | Account `100024567890`, Amount ₹10,000 | Account balance increased by ₹10,000 | **PASS** |
| **TC010** | Withdraw | Cash Withdrawal | Account `100024567890`, Amount ₹2,000 | Account balance reduced by ₹2,000 | **PASS** |
| **TC011** | Beneficiary | Add Beneficiary | Payee Name, Account No, IFSC Code | Beneficiary record added to list | **PASS** |
| **TC012** | Beneficiary | Delete Beneficiary | Click Remove on Payee | Beneficiary record deleted from database | **PASS** |
| **TC013** | History | View Transactions | Navigate to Transactions page | Render full chronological transaction ledger | **PASS** |
| **TC014** | History | Filter by Type | Select Type = TRANSFER | Table displays only Transfer transactions | **PASS** |
| **TC015** | Notifications | View Notifications | Open Notifications panel | Display unread alerts (Transfer, Welcome msg) | **PASS** |
| **TC016** | Notifications | Mark All Read | Click "Mark All as Read" | All notification badges updated to read state | **PASS** |
| **TC017** | Profile | Update Profile Details | Update Phone Number & Address | Database record updated, sidebar reflects changes | **PASS** |
| **TC018** | Security | Change Password | Valid Current Password, New Password | Password re-hashed with bcrypt and saved | **PASS** |
| **TC019** | Admin | Admin Login | `admin@bank.com` / `Admin@123` | Redirected to Admin Control Dashboard | **PASS** |
| **TC020** | Admin | View All Customers | Click Customer Management | Table displays all registered customers with status | **PASS** |
| **TC021** | Admin | Block Customer | Click Block on Customer ID | Customer status updated to Blocked; Login restricted | **PASS** |
| **TC022** | Admin | Unblock Customer | Click Unblock on Customer ID | Customer status restored to Active | **PASS** |
| **TC023** | Admin | Freeze Bank Account | Click Freeze on Bank Account | Bank Account status set to Blocked | **PASS** |
| **TC024** | Admin | System Reports | View Admin Reports page | System summary cards display accurate counts & transaction volume | **PASS** |
| **TC025** | Security | RBAC Authorization | Customer attempts Admin API | HTTP 403 Forbidden: "User role customer is not authorized" | **PASS** |
