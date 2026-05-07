# ✈️ Far Away – Packing List App

A simple and interactive React app to help you manage your travel packing list.  
Add items, mark them as packed, sort them, and keep everything organized before your trip.

---

## 🚀 Features

- ➕ Add items with quantity
- ✅ Mark items as packed / unpacked
- 🗑️ Delete individual items
- 🧹 Clear full list
- 🔃 Sort items by:
  - Input order
  - Description (A–Z)
  - Packed status
- 💾 Data saved in LocalStorage (persists after refresh)
- 📱 Fully responsive UI (mobile + desktop)

---

## 🛠️ Tech Stack

- React (useState hooks)
- Vite (fast build tool)
- Vanilla CSS (custom responsive design)
- LocalStorage API

---

## 📂 Project Structure
- src/
- │
- ├── components/
- │ ├── header/
- │ ├── userInput/
- │ ├── main/
- │ └── footer/
- │
- ├── App.jsx
- └── main.jsx

---

## 🧠 How It Works

- Items are stored as objects:
```js
{
  id: Date.now(),
  text: "2 apple",
  packed: false
}