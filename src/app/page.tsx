import LobbyList from "@/components/LobbyList";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              <span className="text-orange-500">iRacing</span> Arcade Lobbies
            </h1>
            <p className="text-sm text-gray-400 hidden sm:block">
              Find races. Share codes. Skip the wait.
            </p>
          </div>
          <div className="text-right text-xs text-gray-500">
            <p>Auto-refreshes every 30s</p>
            <p>Lobbies expire automatically</p>
          </div>
        </div>
      </header>

      {/* Banner */}
      <div className="bg-orange-600/10 border-b border-orange-600/20">
        <div className="max-w-5xl mx-auto px-4 py-3 text-center text-sm text-orange-300">
          iRacing Arcade doesn&apos;t have public matchmaking yet &mdash; use this board to find and share lobby codes with the community!
        </div>
      </div>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        <LobbyList />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-12">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
          <p>
            Community-built lobby board for{" "}
            <a
              href="https://store.steampowered.com/app/3226450/iRacing_Arcade/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300"
            >
              iRacing Arcade
            </a>
            . Not affiliated with iRacing or Original Fire Games.
          </p>
        </div>
      </footer>
    </div>
  );
}
