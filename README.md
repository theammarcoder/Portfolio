# Amaar Mazhar - Portfolio Website

A modern, fully responsive personal portfolio website built with Next.js 16, React 19, TypeScript, and TailwindCSS.

## 🚀 Features

- **Modern Design**: Dark theme with vibrant purple accents
- **Fully Responsive**: Works seamlessly on all devices
- **Smooth Animations**: Powered by Framer Motion
- **Contact Form**: Functional email sending via Nodemailer
- **Project Showcase**: Interactive project cards with images
- **Resume Download**: Direct download link for resume

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Frontend**: React 19, TypeScript
- **Styling**: TailwindCSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React, React Icons
- **Form Handling**: React Hook Form + Zod
- **Email**: Nodemailer

## 📦 Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies
```bash
npm install
```

3. Create `.env.local` file
```env
EMAIL_USER=hafiazamaarmazhar757@gmail.com
EMAIL_APP_PASSWORD=your_gmail_app_password
```

4. Run development server
```bash
npm run dev
```

## 🚢 Deployment on Vercel

1. **Push to GitHub**
   - Push your code to a GitHub repository

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository

3. **Add Environment Variables**
   - In Vercel project settings, go to "Environment Variables"
   - Add:
     - `EMAIL_USER`: `hafiazamaarmazhar757@gmail.com`
     - `EMAIL_APP_PASSWORD`: Your Gmail App Password

4. **Deploy**
   - Vercel will automatically build and deploy your site
   - Your site will be live at `your-project.vercel.app`

## 📝 Notes

- Make sure your resume PDF is in the `public` folder as `Resume.pdf`
- Project images are loaded from external URLs (Pexels)
- Contact form requires Gmail App Password (not regular password)

## 📄 License

Private project - All rights reserved

