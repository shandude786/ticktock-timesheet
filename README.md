# Ticktock - Timesheet Management App

A modern timesheet management application built for the Tentwenty Frontend Assessment.

## 🚀 Live Demo
[https://ticktock-timesheet.vercel.app](https://ticktock-timesheet.vercel.app)

## 📦 Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Authentication:** NextAuth.js
- **Deployment:** Vercel

## 🛠️ Setup Instructions

1. Clone the repository
```bash
   git clone https://github.com/yourusername/ticktock-timesheet.git
   cd ticktock-timesheet
```

2. Install dependencies
```bash
   npm install
```

3. Create `.env.local` file
```
   NEXTAUTH_SECRET=your-secret-key
   NEXTAUTH_URL=http://localhost:3000
```

4. Run development server
```bash
   npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## 🔐 Demo Credentials
- **Email:** john@tentwenty.com
- **Password:** password123

## 📁 Project Structure
[Include folder structure here]

## 🎯 Features
- ✅ Dummy authentication with NextAuth
- ✅ Protected dashboard routes
- ✅ Timesheet table with sorting & filtering
- ✅ Pagination with per-page selector
- ✅ Weekly detail view with day-by-day breakdown
- ✅ Add/Edit/Delete task entries
- ✅ Form validation
- ✅ Responsive design
- ✅ Internal API routes

## 🤔 Assumptions & Notes
- Used mock data stored in-memory (resets on server restart)
- Week status calculated: 40hrs = Completed, >0 & <40 = Incomplete, 0 = Missing
- Date filtering shows all weeks that overlap with the selected range

## ⏱️ Time Spent
- Total: ~18 hours
- Setup & Auth: 2 hours
- UI Components: 3 hours
- Table View: 4 hours
- List View: 4 hours
- Modal & CRUD: 3 hours
- Polish & Deployment: 2 hours

## 🧪 Running Tests
```bash
npm run test
```

## 📝 License
MIT