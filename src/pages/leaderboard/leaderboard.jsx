
import { useState, useEffect } from "react";
import { getLeaderboard } from "../../lib/api";

export default function Leaderboard() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getLeaderboard()
      .then(setPlayers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const getRankDisplay = (rank) => {
    switch (rank) {
      case 1:
        return "🥇";
      case 2:
        return "🥈";
      case 3:
        return "🥉";
      default:
        return `#${rank}`;
    }
  };

  return (
    <div className="mx-auto max-w-5xl">

      {/* Header */}
      <section className="mb-8 rounded-xl bg-slate-900 p-8 text-center text-white shadow-lg">
        <h1 className="text-4xl font-bold">Leaderboard</h1>
        <p className="mt-2 text-slate-300">
          Compete with other players and climb the rankings.
        </p>
      </section>

      {/* Loading */}
      {loading && (
        <div className="py-16 text-center text-slate-500">
          Loading leaderboard...
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-xl bg-red-50 p-6 text-center text-red-600">
          Failed to load leaderboard: {error}
        </div>
      )}

      {/* Leaderboard Table */}
      {!loading && !error && (
        <div className="overflow-hidden rounded-xl bg-white shadow-lg">

          {players.length === 0 ? (
            <div className="py-16 text-center text-slate-500">
              <p className="text-xl font-semibold">No rankings yet</p>
              <p className="mt-2 text-sm">
                Complete a game to appear on the leaderboard.
              </p>
            </div>
          ) : (
            <table className="w-full">

              <thead className="bg-slate-800 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Rank</th>
                  <th className="px-6 py-4 text-left">Player</th>
                  <th className="px-6 py-4 text-right">High Score</th>
                </tr>
              </thead>

              <tbody>
                {players.map((player, index) => {
                  const rank = index + 1;

                  return (
                      <tr key={player.userId}
                          className="border-b last:border-none transition hover:bg-slate-50"
                      >
                          <td className="px-6 py-4 font-semibold">
                              {getRankDisplay(rank)}
                          </td>

                          <td className="px-6 py-4 font-medium text-slate-800">
                              {player.username}
                          </td>

                          <td className="px-6 py-4 text-right font-bold text-slate-700 tabular-nums">
                              {Number(player.score).toLocaleString()}
                          </td>
                      </tr>
                  );
              })}
              </tbody>

            </table>
          )}
        </div>
      )}

    </div>
  );
}
