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
- PostgreSQL database
- OpenAI API key (for chat functionality)

### Installation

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
   - `NEXTAUTH_SECRET`: Any random string (not used in prototype but needed for build)

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Push schema to database
   npm run db:push
   
   # Seed with sample data
   npm run db:seed
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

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

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **AI**: OpenAI GPT-3.5-turbo
- **UI Components**: Radix UI + custom components

## 📝 Important Notes

### Prototype Limitations

- **No Real Authentication**: Uses mock users stored in localStorage
- **No SSO Integration**: Authentication is simulated
- **Local Storage Based**: User selection persists in browser only
- **Development Focus**: Not production-ready (missing error boundaries, comprehensive error handling, etc.)

### API Authentication

API routes expect a `x-user-id` header with the mock user ID. This is automatically handled by client-side code using `lib/api-client.ts`.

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

