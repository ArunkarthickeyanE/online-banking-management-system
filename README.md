# ONLINE BANKING MANAGEMENT SYSTEM
### OBJECT ORIENTED ANALYSIS AND SOFTWARE ENGINEERING (OOASE)

A complete, professional, full-stack academic web application and Object-Oriented Analysis & Design (OOAD) software engineering project.

---

## 🚀 QUICK START & RUNNING INSTRUCTIONS

### 1. Start Backend Server
```bash
cd online-banking-management-system/backend
npm install
npm run seed     # Seeds initial database credentials & accounts
npm start        # Starts Express server on http://localhost:5000
```

* **Customer Demo Login:** `customer@bank.com` / `Password@123`
* **Admin Demo Login:** `admin@bank.com` / `Admin@123`

### 2. Start Frontend React Web Application
```bash
cd online-banking-management-system/frontend
npm install
npm run dev      # Starts Vite dev server on http://localhost:3000
```

---

## 🛠️ TECHNOLOGY STACK

- **Frontend:** React.js, HTML5, Vanilla CSS3, JavaScript ES6+, Lucide Icons
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (`onlineBankingDB`)
- **ODM:** Mongoose
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** `bcryptjs`
- **Design Patterns:** Singleton (DB Connection), Factory Pattern (Transactions), Observer Pattern (Notifications)
- **API Testing:** Postman Collection (`postman/banking-api-collection.json`)
- **UML Design:** ArgoUML / PlantUML / Mermaid

---

## 📁 PROJECT FOLDER STRUCTURE

```
online-banking-management-system/
├── backend/
│   ├── config/ (db.js - Singleton)
│   ├── controllers/ (authController, customerController, accountController, transactionController, beneficiaryController, notificationController, adminController)
│   ├── middleware/ (auth.js, role.js, errorHandler.js)
│   ├── models/ (User, Customer, Administrator, BankAccount, Beneficiary, Transaction, Notification, AuditLog)
│   ├── routes/ (authRoutes, customerRoutes, accountRoutes, transactionRoutes, beneficiaryRoutes, notificationRoutes, adminRoutes)
│   ├── services/ (transactionFactory.js - Factory Pattern, notificationObserver.js - Observer Pattern, auditService.js)
│   ├── utils/ (seedData.js)
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/ (Navbar, Sidebar, BalanceCard, TransactionTable, StatusBadge, ConfirmationModal)
│   │   ├── context/ (AuthContext.jsx)
│   │   ├── pages/ (Login, Register, CustomerDashboard, AccountDetails, TransferMoney, DepositMoney, WithdrawMoney, Beneficiaries, Transactions, Notifications, Profile, AdminDashboard, AdminCustomers, AdminAccounts, AdminTransactions, AdminReports, AdminAuditLogs)
│   │   ├── services/ (api.js - API client with mock fallback for instant viva demo)
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── database/
│   └── seed.js
├── postman/
│   └── banking-api-collection.json
├── docs/
│   ├── requirements/ (SRS.md)
│   ├── uml/ (UML_DIAGRAMS.md)
│   ├── testing/ (TestCases.md)
│   ├── jira/ (JiraBoard.md)
│   └── ACADEMIC_PROJECT_REPORT.md
└── README.md
```

---

## 🎓 ACADEMIC DOCUMENTATION & VIVA PREPARATION

All mandatory documentation files requested in the specification are generated under `docs/` and formatted in full compliance with OOAD standard guidelines.
