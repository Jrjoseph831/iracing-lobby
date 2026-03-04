"use client";

import { useState } from "react";
import type { Lobby } from "@/lib/db";

function timeRemaining(expiresAt: string): string {
  const now = new Date();
  const expires = new Date(expiresAt + "Z");
  const diff = expires.getTime() - now.getTime();
  if (diff <= 0) return "Expired";
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  if (hours > 0) return `${hours}h ${minutes}m left`;
  return `${minutes}m left`;
}

export default function LobbyCard({ lobby }: { lobby: Lobby }) {
  const [copied, setCopied] = useState(false);
  const spotsLeft = lobby.max_players - lobby.current_players;
  const isFull = spotsLeft <= 0;

  async function copyCode() {
    await navigator.clipboard.writeText(lobby.lobby_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-5 hover:border-orange-500/50 transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <h3 className="font-semibold text-white truncate">{lobby.host_name}</h3>
          {lobby.track && (
            <p className="text-sm text-orange-400 truncate">{lobby.track}</p>
          )}
        </div>
        <button
          onClick={copyCode}
          className="flex-shrink-0 bg-orange-600 hover:bg-orange-500 text-white font-mono font-bold px-4 py-2 rounded-md text-sm transition-colors cursor-pointer"
        >
          {copied ? "COPIED!" : lobby.lobby_code}
        </button>
      </div>

      <p className="text-gray-300 text-sm mb-4 line-clamp-2">{lobby.description}</p>

      <div className="flex items-center justify-between text-xs text-gray-400">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
              isFull
                ? "bg-red-900/50 text-red-400"
                : spotsLeft <= 2
                ? "bg-yellow-900/50 text-yellow-400"
                : "bg-green-900/50 text-green-400"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isFull ? "bg-red-400" : spotsLeft <= 2 ? "bg-yellow-400" : "bg-green-400"
              }`}
            />
            {lobby.current_players}/{lobby.max_players} players
          </span>
        </div>
        <span>{timeRemaining(lobby.expires_at)}</span>
      </div>
    </div>
  );
}
