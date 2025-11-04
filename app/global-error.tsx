'use client';

// Force dynamic rendering - skip static generation
export const dynamic = 'force-dynamic';

export default function GlobalError({
  _error,
  reset,
}: {
  _error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center p-6">
          <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
          <button
            onClick={reset}
            className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-400"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}

