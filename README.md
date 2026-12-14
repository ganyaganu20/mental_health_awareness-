# ELEVATE – Mental Health Awareness and Verified Helpline Directory

**"Every Person. Every Profession. Every Generation."**

A full-stack Community / Societal Project by Computer Science & Engineering (CSE) students at **Channabasaveshwara Institute of Technology (CIT), Gubbi, Karnataka**.

---

## Project Architecture

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (`/frontend`)
- **Backend:** Node.js, Express.js, REST APIs, JWT + bcryptjs authentication (`/backend`)
- **Database:** Local SQLite (`database/elevate.sqlite`, zero password required) via built-in `node:sqlite`, plus reference MySQL schema/seed files (`database/schema.sql`, `database/seed.sql`).

## Quick Setup (Beginner Friendly)

1. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment Variables (`backend/.env`):**
   Default local SQLite config requires no database password:
   ```env
   PORT=5000
   SQLITE_DB_PATH=database/elevate.sqlite
   JWT_SECRET=elevate_cit_gubbi_local_secret_key_2026
   ADMIN_USERNAME=admin
   ADMIN_EMAIL=admin@elevate-cit.org
   ADMIN_PASSWORD=ElevateAdmin@2026
   ```

3. **Initialize SQLite Database & Seed Data:**
   ```bash
   cd backend
   npm run init-db
   ```

4. **Start the Server:**
   ```bash
   cd backend
   npm start
   ```
   Open `http://localhost:5000` in your browser.

5. **Admin Dashboard & TrustTrack:**
   Visit `http://localhost:5000/pages/admin.html` and sign in using the seeded admin credentials in `backend/.env`.

---

## Disclaimer

ELEVATE is an educational mental health awareness platform. It does not provide medical diagnosis, counselling or emergency treatment. If you need help, contact a qualified professional or an appropriate verified support service such as **Tele-MANAS (14416 / 1800-891-4416)**.
