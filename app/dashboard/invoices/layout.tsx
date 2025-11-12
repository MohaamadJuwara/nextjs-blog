import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Invoices',
  description: 'Invoices',
};

export default function InvoicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

