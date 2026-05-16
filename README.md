# Internshala Clone – Internship Search Page

A frontend replica of the Internshala internship search page built with **React (Vite)** and **Tailwind CSS**.  
It fetches real internship data from the Internshala API and provides powerful client‑side filtering.

🔗 **Live Demo:** [Add your deployed link here]  
📁 **GitHub Repo:** [https://github.com/Shoibal-281612/internpage_clone]

---

## ✨ Features

- **Fetch real internship data** from `https://internshala.com/hiring/search`
- **Full frontend filtering** (no extra API calls) by:
  - Profile name
  - Location
  - Work from home / Part‑time
  - Duration (exact match)
  - Stipend range slider (₹2k – ₹10k)
  - Starting date (from or after a chosen date)
  - Maximum duration in months
  - Special checkpoints:
    - Internships with job offer
    - Fast Response
    - Early Applicant
    - Internships for women
- **Responsive design**:
  - Desktop: Filters sidebar always visible
  - Mobile: Filters accessible via a “Filters” button (slide‑in overlay)
- **Pixel‑faithful UI** including:
  - Navbar with dropdown (Login/Register as student/employee)
  - Breadcrumb: “Home / Internships”
  - Training promo banner (with coupon code & timer)
  - Internship cards with company logo, actively hiring badge, skills tags
- **Modular code** – custom hooks, separate components, pure filter logic

---

## 🛠️ Tech Stack

- **React 18** (with Hooks)
- **Vite** – fast build tool
- **Tailwind CSS v4** – utility‑first styling
- **ESLint** – code linting

---

## 📦 Installation & Setup

### Prerequisites

- Node.js (v16 or later)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/internshala-clone.git
   cd internshala-clone
