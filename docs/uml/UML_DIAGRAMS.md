# UML DIAGRAMS SPECIFICATION
## ONLINE BANKING MANAGEMENT SYSTEM
**SUBJECT:** OBJECT ORIENTED ANALYSIS AND SOFTWARE ENGINEERING (OOASE)

---

### 1. USE CASE DIAGRAM

```mermaid
usecaseDiagram
  actor Customer
  actor Administrator

  rectangle "Online Banking Management System" {
    usecase "Register Account" as UC_Reg
    usecase "Login" as UC_Login
    usecase "View Dashboard" as UC_Dash
    usecase "View Account & Check Balance" as UC_Bal
    usecase "Transfer Money" as UC_Transfer
    usecase "Deposit Money" as UC_Deposit
    usecase "Withdraw Money" as UC_Withdraw
    usecase "Manage Beneficiaries" as UC_Ben
    usecase "View & Search Transactions" as UC_Txn
    usecase "View Notifications" as UC_Notif
    usecase "Update Profile & Change Password" as UC_Prof
    
    usecase "Authenticate User" as UC_Auth
    usecase "Validate Beneficiary" as UC_ValBen
    usecase "Validate Balance" as UC_ValBal
    usecase "Process Transaction" as UC_ProcTxn
    usecase "Update Account Balance" as UC_UpdBal

    usecase "View & Manage Customers" as UC_AdmCust
    usecase "View & Manage Accounts" as UC_AdmAcc
    usecase "Monitor Transactions" as UC_AdmTxn
    usecase "Block / Unblock Account" as UC_AdmBlock
    usecase "Generate Reports" as UC_AdmRep
  }

  Customer --> UC_Reg
  Customer --> UC_Login
  Customer --> UC_Dash
  Customer --> UC_Bal
  Customer --> UC_Transfer
  Customer --> UC_Deposit
  Customer --> UC_Withdraw
  Customer --> UC_Ben
  Customer --> UC_Txn
  Customer --> UC_Notif
  Customer --> UC_Prof

  Administrator --> UC_Login
  Administrator --> UC_AdmCust
  Administrator --> UC_AdmAcc
  Administrator --> UC_AdmTxn
  Administrator --> UC_AdmBlock
  Administrator --> UC_AdmRep

  UC_Login ..> UC_Auth : <<include>>
  UC_Transfer ..> UC_Auth : <<include>>
  UC_Transfer ..> UC_ValBen : <<include>>
  UC_Transfer ..> UC_ValBal : <<include>>
  UC_Transfer ..> UC_ProcTxn : <<include>>
  UC_Transfer ..> UC_UpdBal : <<include>>
```

---

### 2. CLASS DIAGRAM

```mermaid
classDiagram
  class User {
    -ObjectId userId
    -String name
    -String email
    -String phone
    -String password
    -String address
    -String role
    -Date createdAt
    +register()
    +login()
    +logout()
    +updateProfile()
    +changePassword()
  }

  class Customer {
    -String customerId
    -List accountNumbers
    -String status
    +viewDashboard()
    +checkBalance()
    +transferMoney()
    +depositMoney()
    +withdrawMoney()
    +addBeneficiary()
    +removeBeneficiary()
    +viewTransactions()
  }

  class Administrator {
    -String adminId
    -String role
    -List permissions
    +manageCustomer()
    +manageAccount()
    +monitorTransaction()
    +blockAccount()
    +unblockAccount()
    +generateReport()
  }

  class BankAccount {
    -ObjectId accountId
    -String accountNumber
    -String accountType
    -Double balance
    -String currency
    -String status
    -Date createdAt
    +checkBalance()
    +deposit()
    +withdraw()
    +updateBalance()
    +freezeAccount()
    +activateAccount()
  }

  class Transaction {
    -String transactionId
    -String senderAccount
    -String receiverAccount
    -String transactionType
    -Double amount
    -String remarks
    -String status
    -Date transactionDate
    +createTransaction()
    +validateTransaction()
    +processTransaction()
    +updateStatus()
  }

  class Beneficiary {
    -ObjectId beneficiaryId
    -ObjectId customerId
    -String name
    -String accountNumber
    -String bankName
    -String ifscCode
    -String nickname
    -String status
    +addBeneficiary()
    +updateBeneficiary()
    +removeBeneficiary()
  }

  class Notification {
    -ObjectId notificationId
    -ObjectId customerId
    -String title
    -String message
    -String type
    -Boolean isRead
    -Date createdAt
    +sendNotification()
    +markAsRead()
  }

  class Authentication {
    -String token
    -Date loginTime
    +authenticateUser()
    +generateToken()
    +validateToken()
    +logout()
  }

  class Bank {
    -String bankId
    -String bankName
    -String branch
    +processTransaction()
    +manageAccounts()
  }

  class Report {
    -ObjectId reportId
    -String reportType
    -Date generatedDate
    +generateReport()
  }

  class AuditLog {
    -ObjectId logId
    -ObjectId userId
    -String action
    -String ipAddress
    -Date timestamp
    +createLog()
  }

  User <|-- Customer : Generalization
  User <|-- Administrator : Generalization
  User "1" -- "1" Authentication : Associated
  Customer "1" *-- "1..*" BankAccount : Composition
  Customer "1" o-- "0..*" Beneficiary : Aggregation
  Customer "1" -- "0..*" Transaction : Initiates
  Customer "1" -- "0..*" Notification : Receives
  Administrator "1" -- "0..*" Report : Generates
  User "1" -- "0..*" AuditLog : Produces
  Bank "1" -- "1..*" BankAccount : Manages
```

---

### 3. SEQUENCE DIAGRAMS

#### 3.1 CUSTOMER LOGIN
```mermaid
sequenceDiagram
  autonumber
  actor Customer
  participant LoginUI as Login Page
  participant AuthCtrl as Auth Controller
  participant UserMod as User Model
  participant DB as MongoDB
  participant Dashboard

  Customer->>LoginUI: Enter Email & Password
  LoginUI->>AuthCtrl: POST /api/auth/login
  AuthCtrl->>UserMod: findOne({ email })
  UserMod->>DB: Query User document
  DB-->>UserMod: Return User record
  UserMod-->>AuthCtrl: User Instance
  AuthCtrl->>AuthCtrl: Verify bcrypt Password Match
  AuthCtrl->>AuthCtrl: Generate JWT Token
  AuthCtrl-->>LoginUI: 200 OK + JWT Token + User Info
  LoginUI-->>Customer: Redirect to Customer Dashboard
```

#### 3.2 MONEY TRANSFER
```mermaid
sequenceDiagram
  autonumber
  actor Customer
  participant TransferUI as Transfer UI
  participant TxnCtrl as Transaction Controller
  participant AuthSvc as Auth Middleware
  participant BenSvc as Beneficiary Service
  participant AccSvc as Account Model
  participant TxnFactory as Transaction Factory
  participant DB as MongoDB
  participant NotifObs as Notification Observer

  Customer->>TransferUI: Select Beneficiary, Enter Amount & Remarks
  TransferUI->>TxnCtrl: POST /api/transactions/transfer
  TxnCtrl->>AuthSvc: Verify JWT Token
  AuthSvc-->>TxnCtrl: Authorized User
  TxnCtrl->>BenSvc: Validate Beneficiary Account
  TxnCtrl->>AccSvc: Check Sender Balance (balance >= amount)
  AccSvc-->>TxnCtrl: Sufficient Balance Verified
  TxnCtrl->>TxnFactory: createTransaction('TRANSFER', payload)
  TxnFactory-->>TxnCtrl: Validated Txn Instance
  TxnCtrl->>AccSvc: Deduct Sender Balance
  TxnCtrl->>AccSvc: Credit Receiver Balance
  TxnCtrl->>DB: Save Transaction Document
  TxnCtrl->>NotifObs: notify(Money Transfer Event)
  NotifObs->>DB: Create Notification Document
  TxnCtrl-->>TransferUI: 200 OK + Transaction Receipt
  TransferUI-->>Customer: Display Success Screen
```

#### 3.3 DEPOSIT MONEY
```mermaid
sequenceDiagram
  autonumber
  actor Customer
  participant DepositUI as Deposit UI
  participant AccCtrl as Account / Txn Controller
  participant DB as MongoDB
  participant NotifObs as Notification Observer

  Customer->>DepositUI: Select Account, Enter Amount & Remarks
  DepositUI->>AccCtrl: POST /api/transactions/deposit
  AccCtrl->>DB: Update Account Balance (+ Amount)
  AccCtrl->>DB: Save DEPOSIT Transaction Document
  AccCtrl->>NotifObs: notify(Deposit Event)
  NotifObs->>DB: Save Notification
  AccCtrl-->>DepositUI: Deposit Successful
  DepositUI-->>Customer: Display Success Confirmation
```

#### 3.4 WITHDRAW MONEY
```mermaid
sequenceDiagram
  autonumber
  actor Customer
  participant WithdrawUI as Withdraw UI
  participant AccCtrl as Transaction Controller
  participant DB as MongoDB
  participant NotifObs as Notification Observer

  Customer->>WithdrawUI: Select Account & Amount
  WithdrawUI->>AccCtrl: POST /api/transactions/withdraw
  AccCtrl->>DB: Fetch Account Balance
  alt Balance < Amount
    AccCtrl-->>WithdrawUI: 400 Insufficient Balance
    WithdrawUI-->>Customer: Display Error Alert
  else Balance >= Amount
    AccCtrl->>DB: Deduct Balance (- Amount)
    AccCtrl->>DB: Save WITHDRAWAL Transaction
    AccCtrl->>NotifObs: notify(Withdrawal Event)
    AccCtrl-->>WithdrawUI: Withdrawal Successful
    WithdrawUI-->>Customer: Display Success Screen
  end
```

#### 3.5 VIEW TRANSACTION HISTORY
```mermaid
sequenceDiagram
  autonumber
  actor Customer
  participant TxnUI as Transaction UI
  participant TxnCtrl as Transaction Controller
  participant DB as MongoDB

  Customer->>TxnUI: Open History & Apply Filters (Date / Type)
  TxnUI->>TxnCtrl: GET /api/transactions?type=TRANSFER
  TxnCtrl->>DB: Find Transactions matching user accounts
  DB-->>TxnCtrl: Return Transaction List
  TxnCtrl-->>TxnUI: 200 OK + Transactions JSON
  TxnUI-->>Customer: Render Filtered Transaction Table
```

#### 3.6 ADMIN BLOCK ACCOUNT
```mermaid
sequenceDiagram
  autonumber
  actor Administrator
  participant AdminUI as Admin Dashboard
  participant AdminCtrl as Admin Controller
  participant DB as MongoDB
  participant NotifObs as Notification Observer

  Administrator->>AdminUI: Click "Freeze / Block Account"
  AdminUI->>AdminCtrl: PUT /api/admin/accounts/:id/block
  AdminCtrl->>DB: Update BankAccount status to "Blocked"
  AdminCtrl->>DB: Create System Audit Log
  AdminCtrl->>NotifObs: notify(Account Blocked Security Alert)
  NotifObs->>DB: Save Security Notification for Customer
  AdminCtrl-->>AdminUI: 200 OK + Updated Account State
  AdminUI-->>Administrator: Display "Account Blocked" Confirmation
```

---

### 4. ACTIVITY DIAGRAM (MONEY TRANSFER FLOW)

```mermaid
flowchart TD
  A([Start]) --> B[Customer Login]
  B --> C[Authenticate JWT]
  C --> D[Open Customer Dashboard]
  D --> E[Select Transfer Money]
  E --> F[Select Beneficiary & Enter Amount]
  F --> G[Validate Beneficiary Details]
  G --> H[Fetch Sender Available Balance]
  H --> I{Is Balance >= Amount?}
  I -- NO --> J[Display Insufficient Balance Alert]
  J --> K([End])
  I -- YES --> L[Display Review & Confirmation Modal]
  L --> M[Customer Confirms Transfer]
  M --> N[Process Transaction via Factory]
  N --> O[Deduct Sender Balance]
  O --> P[Credit Receiver Account]
  P --> Q[Create Transaction Record in MongoDB]
  Q --> R[Observer Generates Notification]
  R --> S[Display Transfer Success Screen]
  S --> K
```

---

### 5. STATE CHART DIAGRAM (BANK ACCOUNT STATES)

```mermaid
stateDiagram-v2
  [*] --> New : Customer Account Created
  New --> Active : Initial Deposit Verified

  Active --> Transaction_Processing : Transfer / Deposit / Withdraw Triggered
  Transaction_Processing --> Active : Transaction Completed / Reverted

  Active --> Suspended : Zero Balance / Inactivity
  Suspended --> Active : Reactivation Request Approved

  Active --> Blocked : Admin Freeze / Security Flag
  Blocked --> Active : Admin Unblock Verification

  Active --> Closed : Customer Closure Request
  Closed --> [*]
```

---

### 6. COMPONENT DIAGRAM

```mermaid
componentDiagram
  node "Client Browser" {
    [React Customer Interface]
    [React Admin Interface]
  }

  node "Express Application Server" {
    [REST API Gateway]
    [Authentication Service (JWT + bcrypt)]
    [Customer Service]
    [Account Service]
    [Transaction Service (Factory)]
    [Beneficiary Service]
    [Notification Service (Observer)]
    [Report Service]
    [Audit Service]
    [Mongoose ODM]
  }

  database "MongoDB Database Server" {
    [onlineBankingDB]
  }

  [React Customer Interface] --> [REST API Gateway] : HTTP / JSON
  [React Admin Interface] --> [REST API Gateway] : HTTP / JSON

  [REST API Gateway] --> [Authentication Service (JWT + bcrypt)]
  [REST API Gateway] --> [Customer Service]
  [REST API Gateway] --> [Account Service]
  [REST API Gateway] --> [Transaction Service (Factory)]
  [REST API Gateway] --> [Beneficiary Service]
  [REST API Gateway] --> [Notification Service (Observer)]
  [REST API Gateway] --> [Report Service]
  [REST API Gateway] --> [Audit Service]

  [Customer Service] --> [Mongoose ODM]
  [Account Service] --> [Mongoose ODM]
  [Transaction Service (Factory)] --> [Mongoose ODM]
  [Beneficiary Service] --> [Mongoose ODM]
  [Notification Service (Observer)] --> [Mongoose ODM]
  [Audit Service] --> [Mongoose ODM]

  [Mongoose ODM] --> [onlineBankingDB] : Mongo Wire Protocol
```

---

### 7. DEPLOYMENT DIAGRAM

```mermaid
deploymentDiagram
  node "Customer Desktop / Mobile Device" as CustDev {
    artifact "React Web App (SPA)"
  }

  node "Administrator Device" as AdminDev {
    artifact "Admin Console UI"
  }

  node "Web / Reverse Proxy Server" as WebServer {
    artifact "Static File Server / NGINX"
  }

  node "Node.js Application Server" as AppServer {
    artifact "Express REST API App"
    artifact "JWT Security Engine"
  }

  node "Database Server" as DBServer {
    database "MongoDB Database Engine (onlineBankingDB)"
  }

  CustDev -- WebServer : HTTPS / Port 443
  AdminDev -- WebServer : HTTPS / Port 443
  WebServer -- AppServer : Internal Reverse Proxy (Port 5000)
  AppServer -- DBServer : TCP/IP MongoDB Driver Connection (Port 27017)
```
