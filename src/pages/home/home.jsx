// import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getScenes, startGame, getUserData } from '../../lib/api';
// import { startGame } from '../../lib/api';
import { useNavigate } from 'react-router-dom';


function Home() {

    const navigate = useNavigate();
    const [scenes, setScenes] = useState([])
    const [error, setError] = useState(null);
    const [userData, setUserData] = useState([])

    async function handleStartGame(sceneId) {
        console.log("Starting game for sceneId:", sceneId);
        try {
            const data = await startGame(sceneId);
            // setGameSessionId(data.gameSessionId);
            console.log("Start game response data:", data);
            // Navigate to the game page with the sceneId
            navigate(`/game/${sceneId}/${data.gameSessionId}`, {
                state: { sceneId, gameSessionId: data.gameSessionId },
            });
        } catch (error) {
            console.error("Error starting game:", error);
        }
    }

                    

    useEffect(() => {
        getScenes()
            .then(setScenes)
            .catch((err) => setError(err.message));
    }, [])
    
    console.log("Scenes in home page :", scenes)
    useEffect(() => {
        getUserData()
        .then(setUserData)
        .catch((err) => setError(err.message))
    }, [])

    console.log("User data in homepage :", userData)
    

    if(error) return <p>Error: {error}</p>


    return (
        <div className="mx-auto max-w-7xl space-y-10 mt-4">
            {/* Hero */}
            <section className="rounded-xl bg-slate-100 p-10 text-center text-slate-800 shadow-lg">
                <h1 className="mb-4 text-5xl font-bold">
                    Where's Waldo
                </h1>

                <p className="mx-auto max-w-2xl text-slate-600">
                     Find Waldo
                </p>
            </section>

            {/* content */}
            <section className="grid gap-8 lg:grid-cols-4">
                <aside className="rounded-xl bg-white p-6 shadow">
                    <img
                        src="/profile1.jpeg"
                        alt="Player"
                        className="mx-auto mb-4 h-24 w-24 rounded-full object-cover"    
                    />

                    <h2 className="text-center text-xl font-bold">
                        Wednesday
                    </h2>

                    <p className="mt-1 text-center text-gray-500" >
                        Memory Master
                    </p>

                    <div className="mt-6 space-y-3">
                    <div className="flex justify-between">
                        <span>Games Played</span>
                        <span className="font-semibold">24</span>
                    </div>
                    </div>

                    <div className="flex justify-between">
                        <span>High Score</span>
                        <span className="font-semibold text-green-600">
                            18
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span>Current Streak</span>
                        <span className="font-semibold text-blue-600">
                            7
                        </span>
                    </div>

                    {/* <button className="mt-6 w-full rounded-lg bg-blue-600 py-2 font-medium text-white transition hover:bg-blue-700">
                        Start Game
                    </button> */}
                </aside>

                 <div className="grid gap-6 sm:grid-cols-2 lg:col-span-3 xl:grid-cols-3">
                    {scenes.map((scene) => (
                        <button
                        key={scene.id}
                        onClick={() => handleStartGame(scene.id)}
                        className="overflow-hidden rounded-xl bg-white shadow transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >
                        <img
                            src={`http://localhost:5000${scene.imageUrl}`}
                            alt={scene.name}
                            className="h-56 w-full object-cover"
                        />

                        <div className="p-4">
                            <h3 className="text-lg font-semibold">
                            Scene {scene.name}
                            </h3>

                            <p className="mt-2 text-sm text-gray-600">
                            {scene.description}
                            </p>
                        </div>
                        </button>
                    ))}
                </div>
            </section>

        </div>
    )
}

export default Home