# Amity University Lucknow – StepinStudent Enquiry Landing Page

A single-university admission enquiry microsite (not an official Amity website).
Frontend: React + Vite + Tailwind + Framer Motion + Lucide.
Backend: Java 17 + Spring Boot 3.3 + Spring Data JPA + MySQL + SMTP email.

## Important brand / publishing note
This is a StepinStudent-operated enquiry page. It is not the official Amity University website and does not imply an authorized partnership. Use Amity's trademarks, logo and photography only with written permission. The campus hero image below is linked directly to a verified official Amity Lucknow image URL. The logo is represented as a configurable wordmark/crest placeholder in this starter; replace it with an authorized official logo file when permission and the original asset are available.

Official reference: https://www.amity.edu/lucknow/
Official campus image: https://amity.edu/lucknow/images/lucknow.webp

## Run frontend
1. Install Node.js 20+.
2. `cd frontend`
3. `npm install`
4. Copy `.env.example` to `.env`; set `VITE_API_BASE_URL=http://localhost:8080/api`
5. `npm run dev`

## Run backend
1. Install JDK 17 and Maven 3.9+.
2. Create MySQL database `amity_leads`.
3. Copy `backend/.env.example` to your environment and set DB/SMTP credentials.
4. `cd backend && mvn spring-boot:run`

Default API: `POST /api/leads`
The lead endpoint saves the record and sends an email notification if SMTP is configured.
Admin endpoint: `GET /api/admin/leads` requires `X-Admin-Key`. Replace this starter key mechanism with proper authentication before production.

## Configure email
Set `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `LEAD_NOTIFICATION_EMAIL`.
Do not commit credentials. Use an app password where required.

## Lead consent
The form has separate required consent for StepinStudent to contact the student and optional consent for sharing details with Amity. Do not share leads with the university unless the student has explicitly opted in and you have a lawful basis and appropriate authorization.

## Build
Frontend: `npm run build`
Backend: `mvn test`
