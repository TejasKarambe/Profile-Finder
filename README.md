# Profile Finder

A full-stack application for discovering, viewing, and managing profiles, featuring map integration and a modern responsive UI.

## 🚀 Features

- **Profile Discovery**: Browse and search through user profiles with valid filters.
- **Interactive Map**: Visualize profile locations using an interactive map (Leaflet).
- **Detailed Views**: View comprehensive profile details including contact info and bio.
- **Admin Dashboard**: Secure admin interface for creating and editing profiles.
- **Authentication**: JWT-based secure login system.
- **Responsive Design**: Modern, mobile-first UI built with Tailwind CSS.

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Maps**: [React Leaflet](https://react-leaflet.js.org/)
- **HTTP Client**: [Axios](https://axios-http.com/)

### Backend
- **Framework**: [.NET 8 Web API](https://dotnet.microsoft.com/)
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **ORM**: [Entity Framework Core 8](https://learn.microsoft.com/en-us/ef/core/)
- **Authentication**: JWT Bearer Authentication
- **Object Mapping**: [AutoMapper](https://automapper.org/)
- **Documentation**: Swagger / OpenAPI

### DevOps & Tools
- **Containerization**: Docker support
- **Linting**: ESLint

## 📂 Project Structure

```
Profile-Finder/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── pages/         # Application pages (Home, Map, ProfileDetails, etc.)
│   │   ├── components/    # Reusable UI components
│   │   └── ...
│   └── ...
└── server/                 # .NET Backend
    └── ProfileFinder.API/  # Main API Project
        ├── Controllers/    # API Endpoints
        ├── Data/          # EF Core DbContext
        ├── Models/        # Domain Models
        └── ...
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v18+)
- .NET 8 SDK
- PostgreSQL Server

### Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server/ProfileFinder.API
   ```
2. Configure the database connection in `appsettings.json`.
3. Apply migrations to the database:
   ```bash
   dotnet ef database update
   ```
4. Run the API:
   ```bash
   dotnet run
   ```
   The API will start (typically on https://localhost:7xxx) and Swagger docs will be available in development mode.

### Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the local URL provided by Vite.

## 📄 License
[MIT](LICENSE)
