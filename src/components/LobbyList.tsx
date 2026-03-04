"use client";

import { useState, useEffect, useCallback } from "react";
import type { Lobby } from "@/lib/db";
import LobbyCard from "./LobbyCard";
import CreateLobbyForm from "./CreateLobbyForm";

export default function LobbyList() {
  const [lobbies, setLobbies] = useState<Lobby[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLobbies = useCallback(async () => {
    const res = await fetch("/api/lobbies");
    const data = await res.json();
    setLobbies(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchLobbies();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchLobbies, 30000);
    return () => clearInterval(interval);
  }, [fetchLobbies]);

  return (
    <div className="space-y-6">
      <CreateLobbyForm onCreated={fetchLobbies} />

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 mt-3">Loading lobbies...</p>
        </div>
      ) : lobbies.length === 0 ? (
        <div className="text-center py-16 bg-gray-900/50 rounded-lg border border-gray-800">
          <p className="text-2xl mb-2">No active lobbies</p>
          <p className="text-gray-400">
            Be the first to host! Create a lobby above and share your code.
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              {lobbies.length} active {lobbies.length === 1 ? "lobby" : "lobbies"}
            </p>
            <button
              onClick={fetchLobbies}
              className="text-sm text-orange-400 hover:text-orange-300 transition-colors cursor-pointer"
            >
              Refresh
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lobbies.map((lobby) => (
              <LobbyCard key={lobby.id} lobby={lobby} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
