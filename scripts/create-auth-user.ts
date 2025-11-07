/**
 * Script to create an authentication user in the database
 * Run with: pnpm exec tsx scripts/create-auth-user.ts
 */

import bcrypt from 'bcryptjs';
import postgres from 'postgres';

const sql = postgres(process.env.DATABASE_URL!, { ssl: 'require' });

async function createAuthUsersTable() {
  try {
    // Check if table exists first
    const tableExists = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'users'
      );
    `;
    
    if (!tableExists[0].exists) {
      // Create users table for authentication (matching the User type)
      await sql`
        CREATE TABLE users (
          id VARCHAR(255) PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL
        );
      `;
      console.log('✅ Users table created for authentication');
    } else {
      // Check if the table has the right structure
      const columns = await sql`
        SELECT column_name, data_type 
        FROM information_schema.columns 
        WHERE table_name = 'users'
      `;
      
      const hasPassword = columns.some((col: any) => col.column_name === 'password');
      if (!hasPassword) {
        console.log('⚠️  Users table exists but missing password column. Adding it...');
        await sql`ALTER TABLE users ADD COLUMN password VARCHAR(255)`;
        console.log('✅ Password column added');
      } else {
        console.log('✅ Users table already exists with correct structure');
      }
    }
  } catch (error) {
    console.error('❌ Error creating users table:', error);
    throw error;
  }
}

async function createUser(email: string, password: string, name: string) {
  try {
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Generate a UUID for the user ID
    const userId = crypto.randomUUID();
    
    // Check if user already exists
    const existingUser = await sql`
      SELECT * FROM users WHERE email = ${email}
    `;
    
    if (existingUser.length > 0) {
      console.log(`⚠️  User with email ${email} already exists`);
      console.log('   Updating password...');
      await sql`
        UPDATE users 
        SET password = ${hashedPassword}
        WHERE email = ${email}
      `;
      console.log('✅ Password updated');
      return existingUser[0];
    }
    
    // Insert new user
    const result = await sql`
      INSERT INTO users (id, name, email, password)
      VALUES (${userId}, ${name}, ${email}, ${hashedPassword})
      RETURNING id, name, email
    `;
    
    console.log('✅ User created successfully:');
    console.log(`   ID: ${result[0].id}`);
    console.log(`   Name: ${result[0].name}`);
    console.log(`   Email: ${result[0].email}`);
    
    return result[0];
  } catch (error) {
    console.error('❌ Error creating user:', error);
    throw error;
  }
}

async function main() {
  const email = process.argv[2] || 'user@nextmail.com';
  const password = process.argv[3] || '123456';
  const name = process.argv[4] || 'User';
  
  console.log('Creating authentication user...');
  console.log(`Email: ${email}`);
  console.log(`Password: ${password}`);
  console.log(`Name: ${name}`);
  console.log('');
  
  try {
    await createAuthUsersTable();
    await createUser(email, password, name);
    console.log('');
    console.log('✅ Done! You can now log in with:');
    console.log(`   Email: ${email}`);
    console.log(`   Password: ${password}`);
  } catch (error) {
    console.error('❌ Failed to create user:', error);
    process.exit(1);
  } finally {
    await sql.end();
  }
}

main();

