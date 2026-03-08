# Movie App

A modern, responsive movie discovery application built with **React**, **Tailwind CSS v4**, **Framer Motion**, and **Appwrite**.

## 🚀 Features

- **Movie Discovery**: Search for your favorite movies using the TMDB API.
- **Trending Searches**: Tracks and displays trending searches in real-time using Appwrite.
- **Smooth Animations**: Interactive UI elements and transitions powered by Framer Motion.
- **Detailed Insights**: View movie details and ratings through a custom modal system.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop views with Tailwind CSS v4.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Backend**: Appwrite (Database)
- **API**: TMDB (The Movie Database)

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/movie-app.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env.local` file in the root directory and add your credentials:
   ```env
   VITE_TMDB_API_KEY=your_tmdb_api_key
   VITE_APPWRITE_PROJECT_ID=your_project_id
   VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
   VITE_APPWRITE_DATABASE_ID=your_database_id
   VITE_APPWRITE_COLLECTION_ID=your_collection_id
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## 📜 License

This project is licensed under the MIT License.
