import { Link } from "react-router-dom";

function GameCompleted({ score, isAuthenticated }) {

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

            <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl">

                <div className="mb-4 text-6xl">
                    🏆
                </div>

                <h2 className="text-3xl font-bold text-slate-900">
                    Congratulations!
                </h2>

                <p className="mt-3 text-slate-600">
                    You've found all the characters.
                </p>

                <div className="my-8 rounded-xl bg-blue-50 p-6">
                    <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                        Your Final Score
                    </p>

                    <p className="mt-2 text-4xl font-bold text-slate-900">
                        {score?.toLocaleString() ?? "—"}
                    </p>
                </div>
                {
                    isAuthenticated ? (
                        <p>Your score has been saved</p>
                    ) : (
                        <div>
                            <p>create an account or login to track your score. </p>
                            <Link to="/">Login or Signup</Link>
                        </div>
                    )
                }

                <Link
                    to="/home"
                    className="block w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                    Back to Home
                </Link>

            </div>
        </div>
    );
}

export default GameCompleted;