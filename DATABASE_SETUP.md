# Supabase Database Connection Setup

This project has been configured to use your Supabase database with the direct PostgreSQL connection URL you provided.

## Configuration Files Created

### 1. Frontend Configuration (`src/lib/supabase.ts`)

The existing Supabase client configuration is already set up to use environment variables.

### 2. Backend Configuration (`backend/database.py`)

A new database connection module has been created for direct PostgreSQL access.

### 3. API Server (`backend/api.py`)

A FastAPI server has been created that uses the direct database connection.

## Setup Instructions

### Step 1: Create Environment File

Create a `.env.local` file in your project root with the following content:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://cknwkywahgxaomctikbt.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here

# Direct Database Connection
DATABASE_URL=postgresql://postgres:AZSXDCFV@123a@db.cknwkywahgxaomctikbt.supabase.co:5432/postgres
SUPABASE_PROJECT_ID=cknwkywahgxaomctikbt
SUPABASE_DB_PASSWORD=AZSXDCFV@123a
```

### Step 2: Get Your Supabase Anon Key

1. Go to your Supabase dashboard: https://supabase.com/dashboard
2. Select your project: `cknwkywahgxaomctikbt`
3. Go to Settings > API
4. Copy the "anon public" key
5. Replace `your_anon_key_here` in the `.env.local` file

### Step 3: Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### Step 4: Test the Connection

```bash
cd backend
python database.py
```

### Step 5: Start the Backend API Server

```bash
cd backend
python api.py
```

The API will be available at `http://localhost:8000`

## API Endpoints

- `GET /` - Root endpoint
- `GET /health` - Health check with database connection test
- `GET /games` - Get all games
- `GET /games/{game_id}` - Get a specific game

## Database Connection Details

- **Host**: db.cknwkywahgxaomctikbt.supabase.co
- **Port**: 5432
- **Database**: postgres
- **Username**: postgres
- **Password**: AZSXDCFV@123a
- **Connection URL**: postgresql://postgres:AZSXDCFV@123a@db.cknwkywahgxaomctikbt.supabase.co:5432/postgres

## Security Notes

1. **Never commit your `.env.local` file** - it's already in `.gitignore`
2. **Use environment variables** for sensitive data
3. **Configure CORS properly** for production use
4. **Use connection pooling** for production applications

## Troubleshooting

### Connection Issues

1. Check if your IP is allowed in Supabase dashboard
2. Verify the connection string format
3. Ensure the database password is correct

### Frontend Issues

1. Make sure `.env.local` is in the project root
2. Restart your development server after adding environment variables
3. Check browser console for any CORS errors

### Backend Issues

1. Install all required dependencies
2. Check if the database tables exist
3. Verify the database schema matches your queries
