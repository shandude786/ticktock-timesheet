# Ticktock - Timesheet Management App

A modern timesheet management application built for the Tentwenty Frontend Assessment.

![Ticktock Dashboard](./screenshots/dashboard.png)

## 🚀 Live Demo

[https://ticktock-timesheet-f92x8vz92-shandude786s-projects.vercel.app](https://ticktock-timesheet-f92x8vz92-shandude786s-projects.vercel.app/)

## 📦 Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 16 | React framework with App Router |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| NextAuth.js | Authentication |
| React Hook Form | Form handling |
| Zod | Schema validation |
| date-fns | Date utilities |
| Lucide React | Icons |

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/ticktock-timesheet.git
cd ticktock-timesheet
```

2. Install dependencies
```bash
npm install
```

3. Create environment file
```bash
cp .env.example .env.local
```

4. Update `.env.local` with your values
```env
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

5. Run development server
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## 🔐 Demo Credentials

| Email | Password |
|-------|----------|
| john@tentwenty.com | password123 |
| demo@demo.com | demo |

## 📁 Project Structure
```
src/
├── app/
│   ├── (auth)/login/          # Login page
│   ├── (dashboard)/           # Protected dashboard
│   │   ├── timesheets/        # Table view
│   │   └── timesheets/[weekId]/ # List view
│   └── api/                   # API routes
│       ├── auth/              # NextAuth
│       ├── timesheets/        # Timesheet endpoints
│       └── entries/           # Entry CRUD endpoints
├── components/
│   ├── ui/                    # Reusable UI components
│   ├── layout/                # Header, Footer
│   ├── timesheets/            # Timesheet components
│   └── auth/                  # Auth components
├── hooks/                     # Custom React hooks
├── lib/                       # Utilities, auth config
├── data/                      # Mock data
├── types/                     # TypeScript types
└── constants/                 # App constants
```

## 🎯 Features

### Authentication
- ✅ NextAuth.js with credentials provider
- ✅ JWT session strategy
- ✅ Protected routes
- ✅ Login/Logout functionality

### Dashboard (Table View)
- ✅ Paginated timesheet list
- ✅ Sortable columns (Week #, Date, Status)
- ✅ Filter by status (Completed/Incomplete/Missing)
- ✅ Filter by date range
- ✅ Responsive design (mobile cards, desktop table)

### Weekly Detail (List View)
- ✅ Day-by-day task breakdown
- ✅ Progress bar (hours completed)
- ✅ Add new task modal
- ✅ Edit existing tasks
- ✅ Delete tasks with confirmation
- ✅ Auto-update week status

### UI/UX
- ✅ Pixel-perfect Figma implementation
- ✅ Responsive design (mobile-first)
- ✅ Loading states
- ✅ Error handling
- ✅ Form validation

## 🔄 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/timesheets | Get paginated timesheets |
| GET | /api/timesheets/[weekId] | Get week details with entries |
| POST | /api/entries | Create new entry |
| PUT | /api/entries/[entryId] | Update entry |
| DELETE | /api/entries/[entryId] | Delete entry |

## 🤔 Assumptions & Notes

1. **Mock Data**: Using in-memory mock data that resets on server restart. In production, this would connect to a database.

2. **Status Calculation**:
   - COMPLETED = 40 hours
   - INCOMPLETE = 1-39 hours
   - MISSING = 0 hours

3. **Week Structure**: Each week runs Monday-Friday (5 working days).

4. **Authentication**: Using dummy credentials for demo purposes. In production, would integrate with a proper auth backend.

5. **Date Filtering**: Filters show weeks that overlap with the selected date range.

## ⏱️ Time Spent

| Phase | Time |
|-------|------|
| Setup & Configuration | 1.5 hrs |
| Authentication | 2 hrs |
| Dashboard Table View | 3.5 hrs |
| List View & CRUD | 4 hrs |
| Polish & Responsive | 2 hrs |
| Documentation | 1 hr |
| **Total** | **~14 hours** |

## 🧪 Running Tests (Optional)
```bash
npm run test
```

## 📱 Screenshots

### Login Page
![Login](./screenshots/login.png)

### Dashboard - Table View
![Dashboard](./screenshots/dashboard.png)

### Weekly Detail - List View
![List View](./screenshots/list-view.png)

### Add Entry Modal
![Modal](./screenshots/modal.png)

## 🚀 Deployment

The app is deployed on Vercel:
```bash
npm run build
vercel --prod
```

## 📝 License

MIT

---

Built with ❤️ for Tentwenty Frontend Assessment