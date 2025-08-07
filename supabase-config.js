// Supabase Configuration
// Copy these values to your .env.local file

module.exports = {
  // Supabase Project URL
  VITE_SUPABASE_URL: "https://cknwkywahgxaomctikbt.supabase.co",

  // You need to get your anon key from Supabase dashboard
  VITE_SUPABASE_ANON_KEY: "your_anon_key_here",

  // Direct Database Connection
  DATABASE_URL:
    "postgresql://postgres:AZSXDCFV@123a@db.cknwkywahgxaomctikbt.supabase.co:5432/postgres",

  // Project details
  SUPABASE_PROJECT_ID: "cknwkywahgxaomctikbt",
  SUPABASE_DB_PASSWORD: "AZSXDCFV@123a",
};

// Instructions:
// 1. Create a .env.local file in your project root
// 2. Copy the VITE_ variables to your .env.local file
// 3. Get your anon key from Supabase dashboard and replace 'your_anon_key_here'
// 4. The DATABASE_URL can be used for direct database connections in backend services
