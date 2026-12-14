# Masar | مسار

A website that helps first-year students at the Faculty of Computing and Information
Technology (FCIT), King Abdulaziz University, choose their major:
Computer Science, Information Technology, Information Systems or Cybersecurity.

CPIT-405 group project. Not an official KAU website.

## Features

- **Welcome page** introducing FCIT and how the site works
- **Major pages** with courses, careers, weekend challenges and free resources
- **Quiz** (12 questions) that shows how well each major fits you
- **Resources** page with search and filters (major, language)
- **Sign up / log in / log out** with Firebase Authentication
- **Profile** (protected page): change your name, see your last quiz result and saved resources
- **GitHub API**: popular open-source projects for each major, with loading and error messages
- **English and Arabic** (the page flips right-to-left in Arabic)
- Saved resources and quiz results are kept in localStorage for each user
- Works on phones

## Built with

React + Vite, React Router, Firebase Authentication, localStorage, plain CSS, fetch.

## Folder structure

```
src/
  App.jsx            routes
  App.css            all the styles
  firebase.js        firebase setup
  storage.js         save/load favorites and quiz results
  contexts/          AuthContext (login), LanguageContext (english/arabic)
  components/        Navbar, ProtectedRoute, MajorCard, ResourceCard
  pages/             Welcome, Home, MajorDetail, Quiz, Resources, Login, Signup, Profile
  data/              majors, quiz questions, resources, tasters (json)
```

## How to run

1. Install [Node.js](https://nodejs.org), then in this folder run:

   ```bash
   npm install
   ```

2. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
   (free plan, no card needed):
   - **Build > Authentication > Get started**, enable **Email/Password**
   - **Project settings > Your apps > Web (`</>`)**, register the app and copy the config

3. Copy `.env.example` to a new file named `.env` and paste the config values into it.
   The site needs this file to start.

4. Run:

   ```bash
   npm run dev
   ```

   and open http://localhost:5173

## Deploying (Netlify)

1. Push to GitHub, then on Netlify choose **Add new site > Import an existing project**.
2. Build command `npm run build`, publish directory `dist`.
3. Add the same `VITE_FIREBASE_...` values under **Environment variables**.
4. In Firebase, **Authentication > Settings > Authorized domains**, add your Netlify domain.

## Sources

Major information is from the [FCIT catalog 2024-2025](https://fcitweb.kau.edu.sa/fcitwebsite/uploads/FCITCatalog24-25.pdf)
and [kau.edu.sa](https://kau.edu.sa/faculty/en/cis/programs).

## Team
| Name | Role |
|---|---|
|  Renad Alqahtani  | Frontend |
|  Reem Almalki     | Frontend |
|  Rama Alzhrani    | Backend  |
|  Joud Hariri      | Backend  |


