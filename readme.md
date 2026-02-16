# 🎬 YouTube Lite (PH Tube)

A responsive video streaming web application where users can browse, search, and explore videos by categories such as music, comedy, tutorials, and more.
This project demonstrates dynamic API integration, modern UI design, and interactive user experience using vanilla JavaScript.

---

## 🚀 Live Demo

🔗 **Live Site:** _https://infapk02.github.io/PH_TUBE/_
🔗 **Repository:** _https://github.com/infapk02/PH_TUBE_

---

## 📌 Project Overview

**YouTube Lite (PH Tube)** is a lightweight client-side video browsing platform built using REST APIs.
Users can:

- Browse all videos
- Filter videos by categories
- Search videos by title
- View video details in a modal
- Experience smooth loading with a global loader

The project focuses on DOM manipulation, asynchronous data fetching, and responsive UI development.

---

## ✨ Features

### 🔹 Core Features

- ✅ Responsive Navbar with logo, search, and sort button
- ✅ Dynamic Category Buttons loaded from API
- ✅ Active Category Button UX
- ✅ Dynamic Video Cards
- ✅ Verified Author Badge
- ✅ Video Details Modal
- ✅ No Content State UI
- ✅ Search Functionality
- ✅ Global Loader during API calls
- ✅ Responsive Grid Layout (Mobile → Desktop)

### 🔹 Additional UX Improvements

- Smooth loading experience with loader
- Hidden scrollbars for cleaner UI
- Conditional rendering for missing data
- Modal-based video details view

---

## 🛠 Technologies Used

- **HTML5**
- **Tailwind CSS**
- **DaisyUI**
- **Font Awesome**
- **JavaScript (ES6)**
- **REST API Integration**

---

## 📡 API Endpoints

### Categories

```
GET https://openapi.programming-hero.com/api/phero-tube/categories
```

### All Videos

```
GET https://openapi.programming-hero.com/api/phero-tube/videos
```

### Videos by Category

```
GET https://openapi.programming-hero.com/api/phero-tube/category/{categoryId}
```

Example:

```
https://openapi.programming-hero.com/api/phero-tube/category/1001
```

### Search Videos by Title

```
GET https://openapi.programming-hero.com/api/phero-tube/videos?title={videoTitle}
```

Example:

```
https://openapi.programming-hero.com/api/phero-tube/videos?title=shape
```

### Video Details

```
GET https://openapi.programming-hero.com/api/phero-tube/video/{video_id}
```

Example:

```
https://openapi.programming-hero.com/api/phero-tube/video/aaac
```

---

## 📂 Project Structure

```
YouTube-Lite/
│
├── index.html
├── script.js
├── img/
│   ├── Logo.png
│   └── Icon.png
│
└── README.md
```

---

## ⚙️ Installation & Setup

1. Clone the repository

```bash
git clone https://github.com/infapk02/PH_TUBE.git
```

2. Navigate to the project folder

```bash
cd youtube-lite
```

3. Open `index.html` in your browser

No build tools required — runs directly in the browser.

---

## 🧠 Learning Outcomes

This project helped strengthen skills in:

- DOM Manipulation
- Fetch API & Async JavaScript
- Dynamic UI Rendering
- Event Handling
- Responsive Layout Design
- API Data Handling
- UX Improvements with Loaders & States

---

## 🎯 Future Improvements

- Sort videos by views
- Video player integration
- Pagination / infinite scroll
- Dark mode support
- Debounced search input
- State management optimization

---

## 👨‍💻 Author

**Infa Pramanik**
Frontend Developer

- 💼 LinkedIn: _https://www.linkedin.com/in/infapramanik/_
- 🐙 GitHub: _https://github.com/infapk02_

---

## ⭐ Acknowledgment

API provided by **Programming Hero**

---

## 📜 License

This project is created for educational purposes and practice.

---

> If you like this project, consider giving it a ⭐ on GitHub!
