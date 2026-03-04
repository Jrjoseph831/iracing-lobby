"use client";

import { useState } from "react";

const POPULAR_TRACKS = [
  "Daytona International Speedway",
  "Talladega Superspeedway",
  "Indianapolis Motor Speedway",
  "Circuit de Spa-Francorchamps",
  "Nürburgring Nordschleife",
  "Suzuka International Racing Course",
  "Watkins Glen International",
  "Road America",
  "Monza",
  "Silverstone",
  "Laguna Seca",
  "Mount Panorama (Bathurst)",
];

export default function CreateLobbyForm({
  onCreated,
}: {
  onCreated: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const body = {
      host_name: form.get("host_name"),
      lobby_code: form.get("lobby_code"),
      description: form.get("description"),
      track: form.get("track"),
      max_players: Number(form.get("max_players")),
      current_players: Number(form.get("current_players")),
      duration_hours: Number(form.get("duration_hours")),
    };

    const res = await fetch("/api/lobbies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Failed to create lobby");
      setSubmitting(false);
      return;
    }

    setSubmitting(false);
    setOpen(false);
    onCreated();
    (e.target as HTMLFormElement).reset();
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 px-6 rounded-lg text-lg transition-colors cursor-pointer"
      >
        + Host a Lobby
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-900 border border-gray-700 rounded-lg p-6 space-y-4"
    >
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-white">Host a Lobby</h2>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-gray-400 hover:text-white text-2xl leading-none cursor-pointer"
        >
          &times;
        </button>
      </div>

      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-2 rounded text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Your Name *
          </label>
          <input
            name="host_name"
            required
            maxLength={30}
            placeholder="e.g. SpeedDemon42"
            className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Lobby Code *
          </label>
          <input
            name="lobby_code"
            required
            maxLength={20}
            placeholder="e.g. ABC123"
            className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 font-mono uppercase"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">
          Track
        </label>
        <input
          name="track"
          list="track-suggestions"
          maxLength={50}
          placeholder="e.g. Daytona International Speedway"
          className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
        />
        <datalist id="track-suggestions">
          {POPULAR_TRACKS.map((t) => (
            <option key={t} value={t} />
          ))}
        </datalist>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">
          Description *
        </label>
        <textarea
          name="description"
          required
          maxLength={200}
          rows={2}
          placeholder="e.g. 20 lap sprint race, all skill levels welcome!"
          className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 resize-none"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Max Players
          </label>
          <select
            name="max_players"
            defaultValue="12"
            className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:border-orange-500"
          >
            {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Current Players
          </label>
          <select
            name="current_players"
            defaultValue="1"
            className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:border-orange-500"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Expires In
          </label>
          <select
            name="duration_hours"
            defaultValue="2"
            className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:border-orange-500"
          >
            <option value="0.5">30 min</option>
            <option value="1">1 hour</option>
            <option value="2">2 hours</option>
            <option value="4">4 hours</option>
            <option value="8">8 hours</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-orange-600 hover:bg-orange-500 disabled:bg-gray-600 text-white font-bold py-3 px-6 rounded-md transition-colors cursor-pointer"
      >
        {submitting ? "Creating..." : "Create Lobby"}
      </button>
    </form>
  );
}
