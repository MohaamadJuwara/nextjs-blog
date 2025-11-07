'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { neon } from '@neondatabase/serverless';
import { signIn } from '../auth';
import { AuthError } from 'next-auth';

function getSql() {
  if (!process.env.DATABASE_URL) {
    throw new Error('Database URL is not configured');
  }
  return neon(`${process.env.DATABASE_URL}`);
}

const FormSchema = z.object({
  id: z.string(),
  customerId: z.string( {
    invalid_type_error: 'Please select a customer.',
    required_error: 'Please select a customer.',
  }),
  amount: z.coerce.number()
  .gt(0, { message: 'Please enter an amount greater than 0.' }),
  status: z.enum(['pending', 'paid'], {
    invalid_type_error: 'Please select an invoice status.',
    required_error: 'Please select an invoice status.',
  }),
  date: z.string(),
});

const CreateInvoiceSchema = FormSchema.omit({ id: true, date: true });

export type State = {
  errors?: {
    customerId?: string[];
    amount?: string[];
    status?: string[];
  };
  message: string | null;
  error: string | null;
};

export async function createInvoice( prevState: State, formData: FormData) {
  const validatedFields = CreateInvoiceSchema.safeParse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  
  if (!validatedFields.success) {
    return { error: 'Invalid fields.errors', errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Invoice.',
     };
  }
  
  const { customerId, amount, status } = validatedFields.data;
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];

  const sql = getSql();
  try {
    await sql`
   INSERT INTO invoices (customer_id, amount, status, date)
   VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
  `;
  } catch (error) {
    console.error('Error creating invoice:', error);
    return { error: 'Database Error. Failed to Create Invoice.' };
  }

  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');  
  return { message: 'Invoice created successfully' };
}

export async function updateInvoice(id: string, formData: FormData) {
  const validatedFields = CreateInvoiceSchema.safeParse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  
  if (!validatedFields.success) {
    return { error: 'Invalid fields.' };
  }
  
  const { amount } = validatedFields.data;
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];

  const sql = getSql();
  await sql`
    UPDATE invoices
    SET customer_id = ${validatedFields.data.customerId}, 
        amount = ${amountInCents}, 
        status = ${validatedFields.data.status},
        date = ${date}
    WHERE id = ${id}
  `;

  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
  return { message: 'Invoice updated successfully' };
}

export async function deleteInvoice(id: string) {
  const sql = getSql();
  
  // Convert string ID to number
  const invoiceId = parseInt(id);
  
  if (isNaN(invoiceId)) {
    throw new Error('Invalid invoice ID');
  }
  
  try {
    // Use RETURNING to verify deletion actually happened
    const result = await sql`
      DELETE FROM invoices
      WHERE id = ${invoiceId}
      RETURNING id
    `;
    
    // Check if invoice was actually deleted
    if (!result || result.length === 0) {
      throw new Error(`Invoice with ID ${invoiceId} not found`);
    }
    
    revalidatePath('/dashboard/invoices');
    redirect('/dashboard/invoices');
  } catch (error) {
    console.error('Error deleting invoice:', error);
    // Re-throw redirect errors (they're expected by Next.js)
    if (error && typeof error === 'object' && 'digest' in error) {
      throw error; // This is a Next.js redirect
    }
    throw new Error(`Failed to delete invoice: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function authenticate(prevState: string | undefined, formData: FormData) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Authentication failed.';
      }
    }
    throw error;
  }
}