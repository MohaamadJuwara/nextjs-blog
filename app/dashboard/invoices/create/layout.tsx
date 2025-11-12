import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create Invoice',
  description: 'Create a new invoice',
};

export default function CreateInvoiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

