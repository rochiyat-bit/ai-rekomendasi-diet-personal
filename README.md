# 🥗 Rekomendasi Diet Personal - AI-Powered Diet Recommendation System

Aplikasi fullstack berbasis Next.js untuk memberikan rekomendasi diet personal yang dipersonalisasi menggunakan AI Claude (Anthropic). Aplikasi ini mempertimbangkan kondisi kesehatan, alergi, preferensi diet, dan target kesehatan pengguna.

## ✨ Fitur Utama

### Phase 1 (MVP) - ✅ Completed
- ✅ User Management (Register, Login, Profile)
- ✅ Health Profile Management (kondisi kesehatan, alergi, preferensi diet)
- ✅ AI-Powered Diet Recommendation dengan Claude API
- ✅ Food Database dengan makanan Indonesia
- ✅ Perhitungan BMI, BMR, dan TDEE otomatis
- ✅ API endpoints lengkap dengan validasi

### Phase 2 (Coming Soon)
- ⏳ Meal Planning mingguan
- ⏳ Weight Tracking & Progress Charts
- ⏳ Shopping List Generator
- ⏳ Dashboard dengan Analytics

### Phase 3 (Future)
- 📋 Admin Panel untuk Food Management
- 📊 Advanced Analytics
- 🖨️ Export/Print Features

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS, Shadcn/ui
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **AI**: Claude API (Anthropic)
- **Authentication**: Next-Auth (beta)
- **Validation**: Zod
- **Forms**: React Hook Form
- **Charts**: Recharts

## 📋 Prerequisites

Sebelum memulai, pastikan Anda telah menginstall:

- Node.js 18.x atau lebih baru
- PostgreSQL 14.x atau lebih baru
- npm atau yarn
- Git

## 🚀 Quick Start

### 1. Clone Repository

\`\`\`bash
git clone https://github.com/yourusername/ai-rekomendasi-diet-personal.git
cd ai-rekomendasi-diet-personal
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 3. Setup Database

Buat database PostgreSQL:

\`\`\`bash
createdb diet_app
# atau menggunakan psql
psql -U postgres
CREATE DATABASE diet_app;
\q
\`\`\`

### 4. Environment Variables

Copy file \`.env.example\` menjadi \`.env\` dan sesuaikan dengan konfigurasi Anda:

\`\`\`bash
cp .env.example .env
\`\`\`

Edit file \`.env\`:

\`\`\`env
# Database Configuration
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/diet_app
DB_HOST=localhost
DB_PORT=5432
DB_NAME=diet_app
DB_USER=postgres
DB_PASSWORD=your_password

# API Keys
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# NextAuth Configuration
NEXTAUTH_SECRET=your_nextauth_secret_here
NEXTAUTH_URL=http://localhost:3000

# App Configuration
NODE_ENV=development
\`\`\`

**Penting**: Dapatkan API key Anthropic di [https://console.anthropic.com/](https://console.anthropic.com/)

### 5. Sync Database & Seed Data

Sync database (membuat tabel):

\`\`\`bash
npm run db:sync
\`\`\`

Seed data makanan Indonesia:

\`\`\`bash
npm run db:seed
\`\`\`

### 6. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Aplikasi akan berjalan di [http://localhost:3000](http://localhost:3000)

## 📁 Struktur Folder

\`\`\`
ai-rekomendasi-diet-personal/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   │   ├── auth/         # Authentication endpoints
│   │   │   ├── users/        # User endpoints
│   │   │   ├── health-profiles/ # Health profile endpoints
│   │   │   ├── recommendations/ # Diet recommendation endpoints
│   │   │   ├── foods/        # Food database endpoints
│   │   │   ├── meal-plans/   # Meal planning endpoints
│   │   │   └── weight-tracking/ # Weight tracking endpoints
│   │   ├── (auth)/           # Auth pages (login, register)
│   │   ├── (dashboard)/      # Dashboard pages
│   │   ├── layout.tsx
│   │   └── page.tsx          # Home page
│   ├── components/            # React components
│   │   ├── ui/               # Shadcn/ui components
│   │   ├── forms/            # Form components
│   │   ├── cards/            # Card components
│   │   └── charts/           # Chart components
│   ├── lib/                   # Utilities & Services
│   │   ├── db/               # Database
│   │   │   ├── models/       # Sequelize models
│   │   │   ├── migrations/   # Database migrations
│   │   │   ├── seeders/      # Database seeders
│   │   │   └── sequelize.ts  # Database connection
│   │   ├── services/         # Business logic
│   │   │   ├── aiService.ts  # Claude AI integration
│   │   │   ├── recommendationService.ts
│   │   │   └── nutritionService.ts
│   │   ├── utils/            # Utility functions
│   │   │   ├── calculations.ts  # BMI, BMR, TDEE calculators
│   │   │   ├── validators.ts    # Zod schemas
│   │   │   └── formatters.ts    # Data formatters
│   │   └── types/            # TypeScript types
│   └── config/                # Configuration files
│       └── database.ts
├── public/                    # Static files
├── .env.example              # Environment variables template
├── .sequelizerc              # Sequelize CLI config
├── components.json           # Shadcn/ui config
├── tsconfig.json             # TypeScript config
├── tailwind.config.ts        # Tailwind config
└── package.json              # Dependencies
\`\`\`

## 🗄️ Database Schema

### Users
- id (UUID)
- name, email, password
- age, gender, height, weight
- timestamps

### Health Profiles
- id (UUID), userId (FK)
- medicalConditions (JSON array)
- allergies (JSON array)
- dietPreferences (JSON array)
- dietGoal, activityLevel
- bmi, dailyCalorieNeeds (calculated)
- timestamps

### Foods
- id (UUID)
- name, category
- calories, protein, carbs, fat, fiber
- servingSize
- allergens, isHealthyFor (JSON arrays)
- timestamps

### Meal Recommendations
- id (UUID), userId (FK)
- date, mealType
- foodItems (JSON array)
- totalCalories, totalProtein, totalCarbs, totalFat
- aiPrompt, aiResponse
- timestamps

### Meal Plans
- id (UUID), userId (FK)
- weekStartDate
- planData (JSON)
- isActive
- timestamps

### Weight Tracking
- id (UUID), userId (FK)
- weight, bmi
- recordDate, notes
- timestamps

## 🔌 API Endpoints

### Authentication
\`\`\`
POST   /api/auth/register      # Register user
POST   /api/auth/login         # Login user
\`\`\`

### Users
\`\`\`
GET    /api/users/[id]         # Get user by ID
PUT    /api/users/[id]         # Update user
DELETE /api/users/[id]         # Delete user
\`\`\`

### Health Profiles
\`\`\`
GET    /api/health-profiles?userId=xxx    # Get health profile
POST   /api/health-profiles                # Create health profile
PUT    /api/health-profiles/[id]          # Update health profile
DELETE /api/health-profiles/[id]          # Delete health profile
\`\`\`

### Recommendations
\`\`\`
POST   /api/recommendations/generate      # Generate AI recommendation
GET    /api/recommendations?userId=xxx    # List recommendations
\`\`\`

### Foods
\`\`\`
GET    /api/foods?search=xxx&category=xxx # List foods
POST   /api/foods                          # Create food (admin)
PUT    /api/foods/[id]                     # Update food (admin)
DELETE /api/foods/[id]                     # Delete food (admin)
\`\`\`

## 🧮 Calculation Formulas

### BMI (Body Mass Index)
\`\`\`
BMI = weight (kg) / (height (m))²
\`\`\`

### BMR (Basal Metabolic Rate) - Mifflin-St Jeor
\`\`\`
Male:   BMR = (10 × weight) + (6.25 × height) - (5 × age) + 5
Female: BMR = (10 × weight) + (6.25 × height) - (5 × age) - 161
\`\`\`

### TDEE (Total Daily Energy Expenditure)
\`\`\`
TDEE = BMR × Activity Multiplier

Activity Multipliers:
- Sedentary: 1.2
- Light: 1.375
- Moderate: 1.55
- Active: 1.725
- Very Active: 1.9
\`\`\`

## 🤖 AI Integration

Aplikasi menggunakan Claude API dari Anthropic untuk generate rekomendasi diet yang personal. AI mempertimbangkan:

- Profil pengguna (umur, jenis kelamin, BMI)
- Kondisi kesehatan (diabetes, hipertensi, dll)
- Alergi makanan
- Preferensi diet (vegetarian, halal, keto, dll)
- Target diet (menurunkan/menaikkan berat badan)
- Kebutuhan kalori harian

Prompt dirancang khusus untuk menghasilkan menu makanan Indonesia yang sehat dan sesuai.

## 📜 Available Scripts

\`\`\`bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint

npm run db:sync      # Sync database (create tables)
npm run db:seed      # Seed food database
npm run db:reset     # Reset database (WARNING: deletes all data)
\`\`\`

## 🔐 Security Best Practices

- ✅ Password hashing dengan bcrypt
- ✅ Input validation dengan Zod
- ✅ SQL injection prevention (Sequelize ORM)
- ✅ Environment variables untuk sensitive data
- ✅ CORS configuration
- ✅ Server-side & client-side validation

## 🐛 Troubleshooting

### Database Connection Error
\`\`\`bash
# Pastikan PostgreSQL berjalan
sudo service postgresql status

# Pastikan database sudah dibuat
psql -U postgres -l | grep diet_app
\`\`\`

### Port Already in Use
\`\`\`bash
# Ubah port di package.json atau kill process yang menggunakan port 3000
lsof -ti:3000 | xargs kill
\`\`\`

### Anthropic API Error
- Pastikan API key valid
- Cek quota API di dashboard Anthropic
- Periksa network connection

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Next.js Team
- Anthropic (Claude AI)
- Shadcn/ui
- Indonesia Food Database Contributors

---

Made with ❤️ for healthier Indonesia
