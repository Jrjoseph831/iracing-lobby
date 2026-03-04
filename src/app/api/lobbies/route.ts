import { NextRequest, NextResponse } from "next/server";
import { getActiveLobbies, createLobby } from "@/lib/db";

export async function GET() {
  const lobbies = getActiveLobbies();
  return NextResponse.json(lobbies);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const { host_name, lobby_code, description, max_players, current_players, track, duration_hours } = body;

  // Validation
  if (!host_name || typeof host_name !== "string" || host_name.trim().length === 0) {
    return NextResponse.json({ error: "Host name is required" }, { status: 400 });
  }
  if (!lobby_code || typeof lobby_code !== "string" || lobby_code.trim().length === 0) {
    return NextResponse.json({ error: "Lobby code is required" }, { status: 400 });
  }
  if (lobby_code.trim().length > 20) {
    return NextResponse.json({ error: "Lobby code is too long" }, { status: 400 });
  }
  if (!description || typeof description !== "string" || description.trim().length === 0) {
    return NextResponse.json({ error: "Description is required" }, { status: 400 });
  }
  if (description.trim().length > 200) {
    return NextResponse.json({ error: "Description must be 200 characters or less" }, { status: 400 });
  }
  if (host_name.trim().length > 30) {
    return NextResponse.json({ error: "Host name must be 30 characters or less" }, { status: 400 });
  }

  const players = Number(max_players) || 12;
  const current = Math.min(Math.max(Number(current_players) || 1, 1), players);
  const hours = Math.min(Math.max(Number(duration_hours) || 2, 0.5), 8);

  const lobby = createLobby({
    host_name: host_name.trim(),
    lobby_code: lobby_code.trim().toUpperCase(),
    description: description.trim(),
    max_players: Math.min(Math.max(players, 2), 12),
    current_players: current,
    track: (track || "").trim().substring(0, 50),
    duration_hours: hours,
  });

  return NextResponse.json(lobby, { status: 201 });
}
