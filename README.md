# Node.js Cron Scheduler Project

## 📌 Description
This project demonstrates how to use cron jobs in Node.js using node-cron to automate tasks.

## 🚀 Features
- Scheduled background jobs using node-cron
- Invoice processing system
- Automatically archives paid invoices
- File-based storage using JSON

## 🛠 Tech Stack
- Node.js
- Express.js
- node-cron

## ⚙️ How It Works
- Server starts using Express
- Scheduler runs in background
- Every few seconds/minutes:
  - Reads invoice data
  - Filters paid invoices
  - Moves them to archive.json

## ▶️ Run Locally

```bash
npm install
npm run dev

data/
  ├── invoice.json
  └── archive.json
scheduler1.js
scheduler2.js
scheduler3.js
server.js