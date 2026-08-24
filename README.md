# Travel Unbounded

## Overview
Travel Unbounded is a premium experiential travel company website offering curated domestic and international travel packages. The platform allows users to explore breathtaking destinations and submit travel enquiries directly to the company's travel experts.

## Project Purpose
The purpose of this project is to create the frontend experience and robust backend API for a travel company that showcases destinations and handles user travel enquiries reliably through a full-stack Next.js application.

## Tech Stack
- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS v4
- **Backend**: Next.js Route Handlers (API Routes)
- **Database**: MongoDB Atlas
- **ODM**: Mongoose
- **Deployment**: Vercel

## Features
- **Responsive Travel Website**: Fully optimized for mobile (375px), tablet (768px), and desktop (1024px, 1440px) viewports.
- **Destination Sections**: Categorized beautifully into India and International destinations using reusable cards.
- **About Page**: Detailed company story, interactive "Why Choose Us" features, and office locations.
- **Travel Enquiry Form**: Comprehensive booking form with extensive client and server-side validations.
- **Database Persistence**: Enquiries are securely saved to a MongoDB Atlas cluster.
- **Excellent UX**: Built-in loading states, submit button disabling, and friendly success/error messages without relying on standard `alert()` popups.
- **Basic SEO**: Configured metadata specifically for Home, About, and Contact pages.

## Project Structure
- `app/`: Next.js App Router structure (pages, layout, globals.css, API routes).
- `app/api/enquiry/route.js`: The POST and GET endpoints for the enquiry system.
- `components/`: Highly reusable React components (`Navbar`, `Footer`, `Hero`, `DestinationSection`, `DestinationCard`, `WhyChooseUs`, `OfficeCard`, `BookingForm`).
- `data/destinations.js`: Local static data housing destination details.
- `lib/mongodb.js`: MongoDB connection utility configured to prevent excessive connection creation in serverless environments.
- `models/Enquiry.js`: Mongoose schema and validation definitions for the database collection.

## Local Setup
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables (see below).
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables
Create a `.env.local` file in the root of the project with the following variable. (Do not commit this file).
```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/travel_unbounded?retryWrites=true&w=majority
```
An `.env.example` file has been provided for reference.

## API
**Endpoint:** `POST /api/enquiry`
- **Purpose**: Validates and saves a travel enquiry.
- **Payload**: Requires `fullName`, `countryCode`, `contactNumber`, `email`, `dateOfTravel`, `numberOfPeople`, `hotelCategory`, `numberOfChildren`.
- **Response**: Returns HTTP 201 on success, 400 on validation failure, and 500 for internal server errors.

**Endpoint:** `GET /api/enquiry`
- **Purpose**: Retrieves all stored enquiries (newest first) for development/testing purposes.

## Database
MongoDB Atlas was selected for this project because its document-based structure pairs naturally with Next.js, allowing for rapid JSON-based development and seamless integration through Mongoose. Enquiries are persisted to an `enquiries` collection automatically created by Mongoose.

## Validation
- **Client-Side**: The frontend form uses HTML5 validation (`required`, `min`, `type="email"`, `pattern`) combined with React state to catch invalid dates (e.g. past dates) and enforce minimum values before submission.
- **Server-Side**: The API route acts as a secondary, mandatory validation layer ensuring data integrity. It checks for missing fields, validates email formatting using regex, guarantees the travel date is in the future, and restricts `hotelCategory` to specific enum strings.

## Deployment
This application is designed to be deployed on Vercel. 
1. Push this repository to GitHub.
2. Import the project in Vercel.
3. Configure the `MONGODB_URI` Environment Variable in Vercel project settings.
4. Deploy!

## Assumptions
- Static destination data is sufficient for Phase 1 since real-time pricing and inventory systems are out of scope.
- Next.js App Router was chosen because it represents the modern, recommended standard for building scalable React applications with simplified full-stack capabilities (Route Handlers).

## Features Not Included
- User authentication and administration dashboards.
- Payment gateways.
- Real-time hotel inventory tracking.
- AI itinerary generation or chatbots.

## Testing
Extensive manual testing has been performed simulating validation errors (missing name, invalid email, past travel date, zero people, invalid hotel categories) and handling database availability edge cases gracefully. Responsive layouts have been verified across standard device widths.

## Live Demo
(Link to be added after Vercel deployment)

## GitHub Repository
(Link to be added after pushing to GitHub)
