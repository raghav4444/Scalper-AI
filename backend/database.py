import os
import psycopg2
from psycopg2.extras import RealDictCursor
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Database configuration
DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://postgres:AZSXDCFV@123a@db.cknwkywahgxaomctikbt.supabase.co:5432/postgres')

def get_database_connection():
    """
    Create and return a database connection using the direct PostgreSQL URL
    """
    try:
        connection = psycopg2.connect(
            DATABASE_URL,
            cursor_factory=RealDictCursor
        )
        return connection
    except Exception as e:
        print(f"Error connecting to database: {e}")
        return None

def execute_query(query, params=None):
    """
    Execute a query and return results
    """
    connection = get_database_connection()
    if not connection:
        return None
    
    try:
        with connection.cursor() as cursor:
            cursor.execute(query, params)
            if query.strip().upper().startswith('SELECT'):
                return cursor.fetchall()
            else:
                connection.commit()
                return cursor.rowcount
    except Exception as e:
        print(f"Error executing query: {e}")
        connection.rollback()
        return None
    finally:
        connection.close()

def test_connection():
    """
    Test the database connection
    """
    try:
        connection = get_database_connection()
        if connection:
            with connection.cursor() as cursor:
                cursor.execute("SELECT version();")
                version = cursor.fetchone()
                print(f"Database connection successful: {version}")
                return True
        return False
    except Exception as e:
        print(f"Database connection failed: {e}")
        return False

if __name__ == "__main__":
    # Test the connection
    test_connection() 