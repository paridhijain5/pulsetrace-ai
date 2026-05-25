export default function Loading() {
  return (
    <div className="h-screen bg-black flex items-center justify-center">
      <div className="flex flex-col items-center">
        <div className="h-16 w-16 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin" />

        <p className="mt-6 text-zinc-400 text-lg">
          Initializing PulseTrace AI Engine...
        </p>
      </div>
    </div>
  );
}