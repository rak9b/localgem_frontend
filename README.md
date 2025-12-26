# 🎨 LocalGems Frontend - Premium User Experience

This is the frontend application for **LocalGems**, built with a focus on vibrant aesthetics, smooth micro-animations, and a responsive glassmorphic interface.

---

## 🚀 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Form Handling**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **API Client**: [Axios](https://axios-http.com/)
- **Routing**: [React Router 7](https://reactrouter.com/)

---

## 📂 Project Structure

```text
src/
├── components/     # Reusable UI components (buttons, inputs, cards)
│   ├── layout/     # Navbar, Footer
│   ├── tours/      # TourCard, TourMap
│   └── ui/         # Base UI building blocks
├── context/        # Auth, Toast, Wishlist, Currency contexts
├── data/           # Mock data for prototyping (if needed)
├── lib/            # Utilities (api instance, formatting, cn helper)
├── pages/          # Full page components (Home, Explore, Login, Register)
├── types/          # TypeScript interface definitions
└── App.tsx         # Main entry and routing
```

---

## 🛠️ Key Features

### 1. Interactive Exploration
- **Dynamic Filtering**: Filter tours by category or search by keywords.
- **View Toggles**: Switch between list and map views seamlessly.
- **Micro-Animations**: Uses Framer Motion for smooth hover states and page transitions.

### 2. Secure Authentication
- **Persistent Sessions**: JWT tokens are stored and managed via centralized context.
- **Protected Routes**: Ensuring users only access dashboard features when logged in.
- **Real-time Feedback**: Toast notifications for success/error states.

### 3. Integrated Booking
- **Dynamic Pricing**: Instant calculation of totals based on guests and fees.
- **Stripe Integration**: Secure payment processing gateway.

---

## 💻 Getting Started

### 1. Installation
```bash
npm install
```

### 2. Development Server
```bash
npm run dev
```
The app will be available at `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```

---

## 🚢 Deployment

Optimized for **Vercel** or **Netlify**. Ensure that the `VITE_API_BASE_URL` points to your deployed backend.

---
Developed with ✨ by the LocalGems UI Team.
