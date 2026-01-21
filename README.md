# Shrinkify
Shrinkify is a modern, full-stack link shortener application designed to provide a seamless and premium user experience. It allows users to shorten URLs, track their history, and generate QR codes.

## Live Demo
The live demo is available at [Shrinkify](https://shrinkify.syfisrdh.art/).

## Features
- **Link Shortening**: Instantly generate short URLs.

- **QR Code Generation**: Automatically generate QR codes for every short link.
- **Soft Delete**: Remove links from your view without permanent deletion (backend support).
- **Responsive Design**: A premium, responsive UI optimized for all devices.
- **Timezone Support**: Handles detailed timestamps including specific timezone support (e.g., Malaysia).

## Tech Stack
### Frontend (`skrinkify-frontend`)
- **Framework**: [Next.js 16](https://nextjs.org/) (React 19)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/), [Shadcn/UI](https://ui.shadcn.com/), [Radix UI](https://www.radix-ui.com/)
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Build Tool**: PostCSS

### Backend (`shrinkify-backend`)
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/)
- **Language**: Python 3.13+
- **Database**: MySQL (using [SQLAlchemy](https://www.sqlalchemy.org/) & `aiomysql` for async support)
- **Dependency Management**: [uv](https://github.com/astral-sh/uv)
- **Server**: Uvicorn

## Getting Started
Follow these instructions to get the project running on your local machine.

### Prerequisites
- **Node.js** (v18 or higher)
- **Python** (v3.13 or higher)
- **MySQL Database**
- **uv** (Recommended for Python dependency management)

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd shrinkify-backend
   ```

2. Create a `.env` file based on the example:
   ```bash
   cp .env.example .env
   ```

3. Configure your `.env` file with your database credentials:
   ```properties
   DATABASE_URL=mysql+aiomysql://user:password@localhost/db_name
   FRONTEND_URL=http://localhost:3000
   ```

4. Install dependencies:
   ```bash
   # Using uv (recommended)
   uv sync
   
   # Or using pip
   pip install -r requirements.txt # Note: You may need to generate this from pyproject.toml if not present
   ```

5. Run the server:
   ```bash
   # Using uv
   uv run main.py
   
   # Or standard python
   python main.py
   ```
   The backend API will be available at `http://localhost:8000`.

#### **Alternative: Run with Docker**

If you prefer using Docker, you can build and run the backend container:

1. **Build the Docker image**:
   ```bash
   docker build -t shrinkify-backend .
   ```

2. **Run the container**:
   Make sure you have your `.env` file created in step 2 above.
   ```bash
   docker run -d -p 8000:8000 --env-file .env --name shrinkify-backend shrinkify-backend
   ```
   The API will be accessible at `http://localhost:8000`.

### 2. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd skrinkify-frontend
   ```

2. Create a `.env.local` file based on the example:
   ```bash
   cp .env.example .env.local
   ```

3. Configure your `.env.local` file:
   ```properties
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

4. Install dependencies:
   ```bash
   npm install
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.