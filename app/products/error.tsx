"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-[90vh] flex flex-col items-center justify-center gap-4">
      <h2 className="text-xl font-semibold text-red-500">Something went wrong!</h2>

      <p className="text-gray-500">{error.message}</p>

      <button onClick={() => reset()} className="px-4 py-2 bg-black text-white rounded-lg">
        Try Again
      </button>
    </div>
  );
}
