# 📊 SalesInsight – Sales Analytics Dashboard

A feature-rich, interactive sales analytics dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4**, and **Recharts**. Visualizes Superstore retail sales data for **2022, 2023, and 2024** with multiple chart types, custom filters, and a fully responsive dark-mode UI.

---

## ✨ Features

- **Multi-Year Comparison** – Toggle between 2022, 2023, and 2024 data
- **3 Chart Types** – Switch between Bar, Line, and Pie charts with a single click
- **Custom Sales Threshold Filter** – Set a minimum monthly revenue to filter out low-performing months
- **Category Filter** – Break down data by Furniture, Technology, or Office Supplies
- **KPI Summary Cards** – At-a-glance metrics: Total Revenue, Units Sold, Avg Order Value, YoY Growth
- **Monthly Breakdown Table** – Sortable, filterable tabular view with totals
- **Dark Mode First** – Premium glassmorphism UI with smooth animations
- **Atomic Design Architecture** – Scalable component hierarchy (Atoms → Molecules → Organisms → Templates → Pages)

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Charts | [Recharts](https://recharts.org/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Utilities | [clsx](https://github.com/lukeed/clsx) |

---

## 📁 Project Structure

```
sales-dashboard/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Dashboard page (state orchestration)
│   │   ├── globals.css           # Global styles + Tailwind
│   │   ├── layout.tsx            # Root layout + metadata + fonts
│   │   └── page.tsx              # Root → redirects to /dashboard
│   ├── components/
│   │   ├── atoms/                # 🔬 Smallest reusable units
│   │   │   ├── Button.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Input.tsx
│   │   │   └── Card.tsx
│   │   ├── molecules/            # 🧪 Composed atoms with a single purpose
│   │   │   ├── ChartTypeSelector.tsx
│   │   │   ├── FilterInput.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── YearSelector.tsx
│   │   │   └── CategorySelector.tsx
│   │   ├── organisms/            # 🏗️ Complex UI sections
│   │   │   ├── SalesChart.tsx    # Recharts: Bar / Line / Pie
│   │   │   ├── FilterBar.tsx     # All controls in one bar
│   │   │   ├── MetricsSummary.tsx
│   │   │   └── SalesTable.tsx
│   │   └── templates/
│   │       └── DashboardTemplate.tsx  # Page layout wrapper
│   ├── data/
│   │   └── salesData.ts          # Mock data + utility functions
│   └── types/
│       └── sales.ts              # Shared TypeScript interfaces
```

---

## 🧱 Atomic Design Principles

This project follows [Atomic Design](https://bradfrost.com/blog/post/atomic-web-design/) by Brad Frost:

| Level | Description | Examples |
|---|---|---|
| **Atoms** | Indivisible building blocks | Button, Badge, Input, Card |
| **Molecules** | Functional groups of atoms | StatCard, FilterInput, YearSelector |
| **Organisms** | Complex UI sections | SalesChart, FilterBar, MetricsSummary |
| **Templates** | Page layout structure | DashboardTemplate |
| **Pages** | Full assembled pages | `/dashboard/page.tsx` |

---

## 📊 Data Source

The mock data is modeled after the [Kaggle Superstore Sales Dataset](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final), containing:
- 3 product categories: **Furniture**, **Technology**, **Office Supplies**
- 12 months × 3 years (2022, 2023, 2024) = 108 data points
- Realistic seasonal trends (Q4 peaks, February dip)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm / yarn / pnpm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/sales-dashboard.git
cd sales-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects automatically to `/dashboard`.

### Build for Production

```bash
npm run build
npm start
```

---

## 🎯 Enhancement Roadmap

- [ ] **API Integration** – Fetch live data from a REST API (e.g., replace mock with real Superstore CSV endpoint)
- [ ] **Export** – Download chart as PNG or data as CSV
- [ ] **Date Range Picker** – Select custom date ranges
- [ ] **Drill-Down** – Click a month to see sub-category breakdown

---

## 📸 Preview

> Dashboard with Bar chart comparing 2022, 2023, 2024 revenue by month. Filters include chart type toggle, year selector, category picker, and custom threshold input.

---

## 📄 License

MIT – feel free to use and modify.
