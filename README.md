<div align="center">
  <img src="src/assets/login.png" alt="GymFlow Pro Logo" width="150" />
  <h1>GymFlow Pro</h1>
  <p><strong>The Premium, All-in-One Gym Management Platform</strong></p>
  <p>
    Elevate your fitness business with modern tools, seamless operations, and beautiful analytics.
  </p>

  <p>
    <a href="#features"><img src="https://img.shields.io/badge/Features-Explore-blue?style=for-the-badge" alt="Features"></a>
    <a href="#architecture"><img src="https://img.shields.io/badge/Architecture-View-orange?style=for-the-badge" alt="Architecture"></a>
    <a href="#installation"><img src="https://img.shields.io/badge/Setup-Install-success?style=for-the-badge" alt="Setup"></a>
  </p>
</div>

---

## 🌟 Product Overview

**GymFlow Pro** is a state-of-the-art Gym Management System tailored for modern gym owners and administrators. Built with a focus on speed, aesthetics, and user experience, it centralizes all core gym operations into a single, elegant interface.

Whether it's managing member subscriptions, processing point-of-sale (POS) transactions, tracking inventory levels, or analyzing revenue trends, GymFlow Pro replaces cluttered legacy software with a fast, reliable, and premium SaaS-level experience.

### 🎯 Who is it for?
* **Gym Owners** looking for a unified dashboard.
* **Administrators** managing day-to-day member check-ins and subscriptions.
* **Sales Staff** handling fitness supplements, water, and merchandise.
* **Fitness Entrepreneurs** seeking deep insights and comprehensive PDF/Excel reports.

---

## 📸 Interactive Workspaces

> *Note: Placeholders for actual application screenshots.*

<div align="center">
  <img src="https://via.placeholder.com/800x400/0f172a/38bdf8?text=Dashboard+Overview" alt="Dashboard" width="800" style="border-radius: 8px; margin-bottom: 20px;" />
  <br>
  <img src="https://via.placeholder.com/390x250/0f172a/38bdf8?text=Member+Management" alt="Members" width="390" style="border-radius: 8px; margin-right: 15px;" />
  <img src="https://via.placeholder.com/390x250/0f172a/38bdf8?text=POS+Checkout" alt="POS" width="390" style="border-radius: 8px;" />
  <br><br>
  <img src="https://via.placeholder.com/390x250/0f172a/38bdf8?text=Inventory+Tracking" alt="Inventory" width="390" style="border-radius: 8px; margin-right: 15px;" />
  <img src="https://via.placeholder.com/390x250/0f172a/38bdf8?text=Revenue+Analytics" alt="Analytics" width="390" style="border-radius: 8px;" />
</div>

---

## ✨ Key Features & Modules

GymFlow Pro automatically scales its tooling based on the active module. Everything you need is natively integrated into the system.

### 📊 Dashboard
* **Real-time KPIs:** Instant visibility into active members, revenue, and daily sales.
* **Revenue Charts:** Beautiful Recharts-powered graphs analyzing financial trends.
* **Recent Activity:** A dynamic feed tracking system-wide interactions (e.g., check-ins, purchases).

### 👥 Member Management
* **Advanced Search:** Find any member instantly by name or ID.
* **Automated Status:** Visual indicators showing active, expiring, or expired memberships.
* **Full Profiles:** Track attendance, purchase history, and personal details via intuitive sliding drawers.

### 💳 Subscription Management
* **Plan Tiers:** Manage different levels of subscriptions seamlessly.
* **One-click Renewals:** Extend member access effortlessly.
* **Expiration Tracking:** Avoid revenue leakage by monitoring overdue accounts.

### 🛒 Sales & POS (Point of Sale)
* **Lightning Fast Checkout:** Built for speed with a responsive `CartContext`.
* **Categorized Products:** Easily navigate between Whey, Creatine, Snacks, and Drinks.
* **Dynamic Receipt Generation:** Provide transparent billing for every transaction.

### 📦 Inventory Management
* **Automated Deduction:** POS sales automatically reduce stock levels via the `ProductsContext`.
* **Low-Stock Alerts:** Visual flags notify staff when it's time to reorder supplements or gear.
* **Product Management:** Full CRUD (Create, Read, Update, Delete) capabilities for all items.

### 💰 Financial Management
* **Payment Tracking:** Secure logging of all inward transactions.
* **Revenue Segmentation:** Differentiate between membership fees and merchandise sales.

### 📈 Reports & Analytics
* **Export Anywhere:** Generate professional **PDFs** (`jsPDF`) and **Excel** spreadsheets (`XLSX`) with a single click.
* **Growth Insights:** Visualize member acquisition over time.

---

## 🏗️ Technical Architecture

GymFlow Pro utilizes a modern, client-heavy architecture, leveraging **React Context API** for global state and synchronized **LocalStorage** hooks for immediate data persistence.

### System Architecture

```mermaid
flowchart LR
    subgraph Frontend [React Application]
        UI[Tailwind UI + Framer Motion]
        Context[Global State Contexts]
        Hooks[Custom React Hooks]
    end

    subgraph Data Layer [Persistence]
        LS[(Browser LocalStorage)]
        SS[(Browser SessionStorage)]
    end

    UI <-->|Read / Dispatch| Context
    Context <-->|Sync| Hooks
    Hooks <-->|JSON.stringify / parse| LS
    Hooks <-->|Auth Persistence| SS
```

### Application Data Flow (POS Example)

```mermaid
sequenceDiagram
    participant User
    participant POS_Page
    participant CartContext
    participant ProductsContext
    
    User->>POS_Page: Adds "Whey Protein" to Cart
    POS_Page->>CartContext: dispatch `addItem`
    CartContext-->>POS_Page: Update UI (Cart Count)
    User->>POS_Page: Clicks "Checkout"
    POS_Page->>CartContext: Request Checkout
    CartContext->>ProductsContext: `reduceStock(items)`
    ProductsContext-->>POS_Page: Stock updated & persisted
    CartContext->>CartContext: `clear()`
    POS_Page-->>User: Show Success Modal
```

---

## 🛠️ Technology Stack

Built with a curated selection of best-in-class libraries and frameworks to ensure lightning-fast performance and developer happiness.

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **React 18** (Vite) | High-performance UI rendering. |
| **Styling & Design** | **Tailwind CSS** | Utility-first, responsive, and highly customizable UI. |
| **Animations** | **Framer Motion** | Fluid transitions, micro-interactions, and layout animations. |
| **State Management** | **React Context** | Lightweight, native global state across modules. |
| **Icons & Typography**| **Lucide React** | Clean, consistent, and customizable SVG iconography. |
| **Data Visualization** | **Recharts** | Interactive, declarative SVG charting for analytics. |
| **Data Export** | **jsPDF / XLSX** | Client-side generation of premium PDF and Excel reports. |

---

## 📂 Project Structure

A clean, modular structure ensures the codebase remains highly maintainable as the application scales.

```text
src/
├── assets/             # Static assets (images, logos)
├── components/         # Reusable UI components
│   ├── auth/           # Login, ProtectedRoute
│   ├── charts/         # Recharts implementations
│   ├── inventory/      # Product management drawers
│   ├── layout/         # Dashboard layout, Sidebar, Topbar
│   ├── members/        # Member profile & form drawers
│   ├── ui/             # Core UI elements (Buttons, Inputs, Modals)
│   └── widgets/        # Dashboard widgets (StatCards, ActivityFeed)
├── context/            # Global State (Auth, Cart, Members, Products, Theme)
├── hooks/              # Custom hooks (useLocalStorage, useAuth)
├── lib/                # Utilities (Export helpers, Mock data seeders)
└── pages/              # Primary route views (Dashboard, POS, Settings, etc.)
```

---

## 🚀 Installation & Setup

Get GymFlow Pro running locally in under 2 minutes. 

### Prerequisites
* Node.js (v18 or higher recommended)
* npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gymapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   > The application will be running at `http://localhost:5173`.

4. **Build for production**
   ```bash
   npm run build
   ```
   > Generates a highly optimized static bundle in the `dist/` directory.

---

## 🔒 Security & Data Integrity

* **Route Protection:** All internal pages are wrapped in a `<ProtectedRoute />` component that verifies active sessions via the `AuthContext`.
* **Session Persistence:** Login state is maintained securely using browser storage with explicit cache invalidation upon logout.
* **Fallback Safety:** Context providers include failsafe mechanisms to regenerate core seeded data (`lib/mockData.js`) if local storage is maliciously altered or corrupted.

---

## ⚡ Performance Optimizations

* **Client-side Routing:** Utilizing `react-router-dom` ensures instant page transitions without full browser reloads.
* **Memoization:** Strategic use of `useCallback` and `useMemo` within the Context API prevents unnecessary re-renders of the component tree during global state updates.
* **Lazy Evaluation:** Local storage reading is executed lazily to prevent blocking the main thread during initial application mount.

---

## 💼 Business Benefits for Gym Owners

1. **100% Data Ownership:** All operations run directly on the machine, guaranteeing zero latency.
2. **Reduced Shrinkage:** Automated POS-to-Inventory connections ensure every scoop of protein and bottle of water is tracked and accounted for.
3. **Actionable Insights:** Say goodbye to guesswork. Exportable financial reports give complete visibility into monthly recurring revenue (MRR) and one-off sales.

---

## 🛣️ Future Roadmap

While GymFlow Pro is highly capable as a local-first application, the architecture is primed for scaling:

* [ ] **Backend Integration:** Replace the `useLocalStorage` hooks with a dedicated API client (e.g., Firebase, Supabase, or custom Node.js backend) for multi-device synchronization.
* [ ] **Member Portal:** A customer-facing portal for members to track their own subscriptions and dietary purchases.
* [ ] **Push Notifications:** Automated email/SMS alerts for expiring memberships.
* [ ] **Hardware Integration:** Support for barcode scanners and automated access control turnstiles.

---

<div align="center">
  <p>Built with ❤️ for modern fitness centers.</p>
</div>
