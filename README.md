# MindPeace - Student Wellbeing Support Platform (Prototype)

A prototype web application for student wellbeing support with AI chat, stress check-ins, and counsellor monitoring capabilities.

## 🎯 Features

- **AI Chat Support**: Students can chat with MindPeace Assistant for wellbeing support
- **Stress Check-ins**: Track mood (1-5) and stress levels (1-10) over time
- **Counsellor Monitoring**: Flagged conversations and high-risk check-ins for counsellor review
- **Appointment Requests**: Students can request counselling appointments
- **Role-based Access**: Student, Counsellor, and Admin views

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- PostgreSQL database (or use a free service like [Supabase](https://supabase.com) or [Neon](https://neon.tech))
- OpenAI API key (for chat functionality)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd mindpeace
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `OPENAI_API_KEY`: Your OpenAI API key

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Push schema to database
   npm run db:push
   
   # Seed with sample data
   npm run db:seed
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

**Note:** No database or API keys needed for local development! The app uses localStorage and mock responses.

## 🌐 Deployment

### Deploy to GitHub Pages (Static Version - Recommended)

This app is configured for **static export** and works perfectly on GitHub Pages!

**Quick Steps:**
1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Select "GitHub Actions" as source
4. The workflow will automatically build and deploy!

Your site will be live at: `https://yourusername.github.io/repository-name/`

**Note:** This static version uses localStorage (browser storage) for data and mock AI responses. No database or API keys needed!

See [DEPLOY.md](./DEPLOY.md) for detailed instructions.

### Alternative: Deploy to Vercel (Full Version with Database)

If you want the full version with real database and OpenAI:

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Import your repository
3. Add environment variables:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `OPENAI_API_KEY`: Your OpenAI API key
4. Deploy!

**Note:** The GitHub Pages version is fully functional as a prototype - all features work with client-side storage!

## 👤 Using the Prototype

**No Authentication Required!**

1. Visit the app - you'll be redirected to the role selector
2. Choose a role:
   - **Student**: Access chat, check-ins, and support features
   - **Counsellor**: View flagged cases and student monitoring
   - **Admin**: Manage users (basic view)
3. Switch roles anytime using the "Switch Role" button in the navbar

### Mock Users

The prototype uses mock users stored in `lib/mock-auth.ts`:
- **Students**: student1, student2, student3 (Stressful Simon)
- **Counsellors**: counsellor1, counsellor2
- **Admin**: admin1

## 📁 Project Structure

```
mindpeace/
├── app/                  # Next.js App Router pages
│   ├── api/             # API routes
│   ├── app/             # Student pages
│   ├── chat/            # Chat interface
│   ├── checkin/         # Check-in form
│   ├── support/         # Support/case status
│   ├── counsellor/      # Counsellor dashboard & flags
│   └── admin/           # Admin pages
├── components/          # React components
├── lib/                 # Utilities and helpers
├── prisma/              # Database schema and migrations
└── public/              # Static assets
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Create migration
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio (database GUI)

### Tech Stack

- **Framework**: Next.js 14 (App Router) - Static Export
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Storage**: Browser localStorage (client-side)
- **AI**: Mock responses (client-side simulation)
- **UI Components**: Radix UI + custom components

## 📝 Important Notes

### Static Deployment Features

- **No Database Required**: Uses browser localStorage for data storage
- **No API Keys Needed**: Mock AI responses (no OpenAI API required)
- **Fully Static**: Can be deployed to GitHub Pages or any static host
- **Client-Side Only**: All functionality works without a server
- **Mock Authentication**: Uses localStorage-based mock users
- **Data Persistence**: Data persists in browser (per device/browser)

## 🐳 Docker Deployment (Optional)

Docker setup is included but not required for the prototype:

```bash
docker-compose up -d
```

## 📄 License

This is a prototype/demo application.

## ⚠️ Disclaimer

MindPeace is a prototype and is NOT a replacement for professional mental health care. If you are in immediate danger, please contact emergency services.

---

**Note**: This prototype is designed for demonstration purposes. For production use, implement proper authentication, security measures, and compliance with healthcare data regulations (HIPAA, GDPR, etc.).

