import { Suspense } from 'react';
import type { ReactNode } from 'react';
import { NavLinks } from '../ui/dashboard/nav-links';
import AcmeLogo from '../ui/acme-logo';
import { PowerIcon } from '@heroicons/react/24/outline';
import '../globals.css';
import { ClientThemeToggle } from '../ui/client-theme-toggle';
import { signOut } from '../../auth';
import type { Metadata } from 'next';
export const experimental_ppr = true;
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        <div className="flex h-full flex-col px-3 py-4 md:px-2">
          <div className="flex h-20 items-end rounded-lg bg-blue-600 p-4 md:h-40">
            <AcmeLogo />
          </div>
          <div className="flex grow flex-col space-y-2">
            <Suspense fallback={<div className="flex flex-col space-y-2"><div className="h-[48px] bg-gray-50 rounded-md animate-pulse"></div><div className="h-[48px] bg-gray-50 rounded-md animate-pulse"></div><div className="h-[48px] bg-gray-50 rounded-md animate-pulse"></div></div>}>
              <div className="flex flex-col space-y-2">
                <NavLinks />
              </div>
            </Suspense>
            <div className="hidden h-auto w-full grow rounded-md bg-gray-50 md:block"></div>
            
            {/* Professional Theme Toggle Footer - Left Corner */}
            <div className="mt-auto py-4">
              <div className="flex items-center justify-start space-x-3">
                <ClientThemeToggle />
                <div className="flex flex-col">
                  <div className="text-sm text-gray-900 font-medium">
                    Theme
                  </div>
                  <div className="text-xs text-gray-900">
                    Light • Dark • Transparent
                  </div>
                </div>
              </div>
            </div>
            
            <form
              action={async () => {
                'use server';
                await signOut();
              }}
            >
              <button className="flex h-[48px] w-full items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium text-gray-900 hover:bg-sky-100 hover:text-blue-600 md:justify-start md:p-2 md:px-3">
                <PowerIcon className="w-6 text-gray-900" />
                <div className="hidden md:block">Sign Out</div>
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="flex-grow p-6 md:overflow-y-auto md:p-12">
        <Suspense fallback={<div>Loading...</div>}>
          {children}
        </Suspense>
      </div>
    </div>
  );
}
