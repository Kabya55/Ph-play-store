# 📱 PH Play Store Web App

A React-based Play Store clone where users can browse apps, install/uninstall them, and view analytics in a dashboard.

---

## 🚀 Features

### 🏠 Home Page

- Shows **Trending Apps (Top 9)**
- Each app displays:
  - App name
  - App icon
  - Category
- **View All button**
  - Redirects to Apps page

---

### 📦 Apps Page

- Displays all available apps
- Each app has:
  - App details
  - Install button

  #### ✅ Install Feature

- Click **Install**
- Button changes to **Installed**
- Shows **Success Toast**
- App added to installed list

  ***

  ### 📦 Installation Page

- Displays all available Installed apps
- Each app has:
  - App details
  - Uninstall button

#### ❌ Uninstall Feature

- Click **Uninstall**
- App removed from installed list
- Shows **Error Toast**
- App disappears from installation page

---

### 📄 App Details Page

- Click any app to view details
- Shows full app information
- Install button available
- Same install functionality works here

---

### 📊 Dashboard Page

- Shows **Pie Chart**
- Displays:
  - Total Installed Apps
  - Total Uninstalled Apps

---

### ⚠️ Error Page

- Custom 404 page
- Shows when route not found

---

## 🛠️ Tech Stack

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- React Toastify
- Recharts / Chart.js

---

## 🔗 Live Link

https://ph-play-store-mocha.vercel.app/
