"use client";

import { Bell, Search } from "lucide-react";

export default function Topbar() {
  return (
    <div
      className="
      mb-8
      flex
      items-center
      justify-between
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900/70
      px-6
      py-4
      backdrop-blur-sm
      "
    >
      {/* Left */}
      <div>
        <h2 className="text-2xl font-semibold text-white">
          PulseTrace Control Center
        </h2>

        <p className="text-sm text-zinc-500 mt-1">
          AI-powered observability dashboard
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <div
          className="
          flex
          items-center
          gap-3
          rounded-2xl
          border
          border-zinc-800
          bg-black/40
          px-4
          py-3
          "
        >
          <Search size={18} className="text-zinc-500" />

          <input
            type="text"
            placeholder="Search incidents..."
            className="
            bg-transparent
            text-sm
            text-white
            outline-none
            placeholder:text-zinc-600
            "
          />
        </div>

        {/* Notification */}
        <button
          className="
          relative
          rounded-2xl
          border
          border-zinc-800
          bg-black/40
          p-3
          transition-all
          hover:border-zinc-700
          "
        >
          <Bell size={20} className="text-zinc-300" />

          <div
            className="
            absolute
            right-2
            top-2
            h-2
            w-2
            rounded-full
            bg-red-500
            "
          />
        </button>

        {/* User */}
        <div
          className="
          flex
          items-center
          gap-3
          rounded-2xl
          border
          border-zinc-800
          bg-black/40
          px-4
          py-2
          "
        >
          <div
            className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-indigo-500
            text-sm
            font-bold
            text-white
            "
          >
            P
          </div>

          <div>
            <p className="text-sm font-medium text-white">
              Admin
            </p>

            <p className="text-xs text-zinc-500">
              AI Ops Engineer
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}