Property Leads App

A Next.js 13+ application for collecting property preferences, storing leads in PostgreSQL, managing submissions via a secure admin dashboard, and sending email notifications to both admin and users.

[image](image.png)

Features

Responsive property submission form with validation

Admin dashboard protected by NextAuth

Email notifications using Nodemailer

Tailwind CSS + Google Fonts (Geist Sans & Mono)

Smooth animations and modal popup on submission

Tech Stack

Frontend: Next.js 13+, React, Tailwind CSS

Backend: Next.js API routes, Prisma ORM

Database: PostgreSQL

Auth: NextAuth.js (Credentials)

Email: Nodemailer

Quick Start
1. Clone the repo
git clone https://github.com/yourusername/property-leads-app.git
cd property-leads-app

2. Install dependencies
npm install

3. Configure .env
DATABASE_URL="postgresql://postgres:password@localhost:5432/buyer_leads?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="a-long-random-string"

EMAIL_SERVER=smtp.gmail.com
EMAIL_PORT=465
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-email-app-password
EMAIL_FROM="Property Leads <your-email@gmail.com>"


Use a Gmail App Password for EMAIL_PASS.

4. Run Prisma migrations
npx prisma migrate dev --name init
npx prisma generate

5. Start the dev server
npm run dev


Visit http://localhost:3000
.

Admin Access

Go to /auth/signin

Default credentials (change in [...nextauth].ts):

Username: admin
Password: mansi123


Access submissions at /admin.

Deployment

Frontend + API: Vercel

Database: PostgreSQL (local or cloud)

Ensure .env variables are configured in the hosting environment.

Future Improvements

Enhanced email templates with HTML/CSS

Search, filter, and pagination in admin dashboard

Multi-user authentication

Multi-language support

