import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import postgres from 'postgres';

const sql = postgres(process.env.DATABASE_URL!, { ssl: 'require' });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Check if users table exists and has password column
    const tableExists = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'users'
      );
    `;

    if (!tableExists[0].exists) {
      // Create users table for authentication
      await sql`
        CREATE TABLE users (
          id VARCHAR(255) PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL
        );
      `;
    } else {
      // Check if password column exists
      const columns = await sql`
        SELECT column_name 
        FROM information_schema.columns 
        WHERE table_name = 'users' AND column_name = 'password'
      `;
      
      if (columns.length === 0) {
        // Check if id is integer or varchar
        const idColumn = await sql`
          SELECT data_type 
          FROM information_schema.columns 
          WHERE table_name = 'users' AND column_name = 'id'
        `;
        
        if (idColumn.length > 0 && idColumn[0].data_type === 'integer') {
          // Existing table has integer id, we need to create a separate auth_users table
          const authTableExists = await sql`
            SELECT EXISTS (
              SELECT FROM information_schema.tables 
              WHERE table_schema = 'public' 
              AND table_name = 'auth_users'
            );
          `;
          
          if (!authTableExists[0].exists) {
            await sql`
              CREATE TABLE auth_users (
                id VARCHAR(255) PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL
              );
            `;
          }
        } else {
          await sql`ALTER TABLE users ADD COLUMN password VARCHAR(255)`;
          const nameColumn = await sql`
            SELECT column_name 
            FROM information_schema.columns 
            WHERE table_name = 'users' AND column_name = 'name'
          `;
          if (nameColumn.length === 0) {
            await sql`ALTER TABLE users ADD COLUMN name VARCHAR(255)`;
          }
        }
      }
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = crypto.randomUUID();

    // Check which table to use - determine if we need auth_users
    const authTableExists = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'auth_users'
      );
    `;
    
    // Check if users table has integer id (which means it's the invoice table, not auth)
    const usersIdColumn = await sql`
      SELECT data_type 
      FROM information_schema.columns 
      WHERE table_name = 'users' AND column_name = 'id'
    `;
    
    let tableName = 'users';
    if (authTableExists[0].exists) {
      tableName = 'auth_users';
    } else if (usersIdColumn.length > 0 && usersIdColumn[0].data_type === 'integer') {
      // Users table has integer id, so we need to use auth_users
      // But it should have been created above, so check again
      const authTableCheck = await sql`
        SELECT EXISTS (
          SELECT FROM information_schema.tables 
          WHERE table_schema = 'public' 
          AND table_name = 'auth_users'
        );
      `;
      if (authTableCheck[0].exists) {
        tableName = 'auth_users';
      } else {
        // Create it now if it wasn't created above
        await sql`
          CREATE TABLE auth_users (
            id VARCHAR(255) PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL
          );
        `;
        tableName = 'auth_users';
      }
    }
    
    // Check if user already exists
    const existingUser = await sql.unsafe(`
      SELECT * FROM ${tableName} WHERE email = $1
    `, [email]);

    if (existingUser.length > 0) {
      // Update password
      await sql.unsafe(`
        UPDATE ${tableName} 
        SET password = $1, name = $2
        WHERE email = $3
      `, [hashedPassword, name || 'User', email]);
      return NextResponse.json({
        message: 'User password updated',
        email,
      });
    }

    // Insert new user
    const result = await sql.unsafe(`
      INSERT INTO ${tableName} (id, name, email, password)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, email
    `, [userId, name || 'User', email, hashedPassword]);

    return NextResponse.json({
      message: 'User created successfully',
      user: result[0],
    });
  } catch (error: any) {
    console.error('Error creating user:', error);
    return NextResponse.json(
      { error: 'Failed to create user', details: error.message },
      { status: 500 }
    );
  }
}

