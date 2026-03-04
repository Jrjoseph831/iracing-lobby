import { NextResponse } from "next/server";
import { deleteLobby } from "@/lib/db";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const numId = Number(id);
  if (isNaN(numId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }
  const deleted = deleteLobby(numId);
  if (!deleted) {
    return NextResponse.json({ error: "Lobby not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
