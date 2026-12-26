import { Link, useParams, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSceneById, verifyGuess, getRemainingTargets } from "../../lib/api";
import CharacterPopup from "../../components/game/characters";
import ClickFeedback from "../../components/game/clickFeedback";
import GameCompleted from "../../components/game/gameCompleted";
import { getImageUrl } from "../../lib/api";



function Game() {


  const [feedback, setFeedback] = useState(null);
  const { sceneId, data:sessionId }  = useParams()
  const location = useLocation()
  // Read session id from url as fallback if not passed in state
  // const gameSessionId = location.state?.gameSessionId || new URLSearchParams(location.search).get("gameSessionId")
  const gameSessionId = Number(sessionId) || location.state?.gameSessionId || new URLSearchParams(location.search).get("gameSessionId")
  // console.log("Game session id in game page :", gameSessionId)

  const isAuthenticated = location.state?.isAuthenticated ?? false;
  
  // console.log("sceneId :",sceneId.characterId)

  
  // const scene = scenes[sceneId];

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [clickPosition, setClickPosition] = useState(null);
  const [scene, setScene] = useState(null);
  const [error, setError] = useState(null);
  const [characters, setCharacters] = useState([])
  const [loading, setLoading ] = useState(true)
  const [isGameCompleted, setIsGameCompleted] = useState(false);
  const [finalScore, setFinalScore] = useState(null);


  useEffect(() => {
    async function loadScene() {
      try { 
        // console.log("Scene id in front load scene :", sceneId)
        const data = await getSceneById(sceneId);
        console.log("Scene data in game page after getSceneById :", data)
        // console.log("Scene data",data)
        // console.log("Scene dot character", data.characters)
        // console.log("Scene character 0 : ",data.characters[0])
        // console.log("Scene character 0's id : ",data.characters[0].id)
        // console.log("Scene character character info : ",data.characters[0].character)
        // console.log("Scene character character name : ",data.characters[0].character.name)


        // console.log("Scene data in game page after setScene :",scene)
        // setCharacters(data.characters);
        // Set the character state as remaing characters.
        const remainingTargets = await getRemainingTargets(gameSessionId);
        console.log("Remaining targets after getRemainingTargets :", remainingTargets)

        const remainingCharacterIds = remainingTargets.map(target => target.characterId);

        console.log("Remaining character ids after getRemainingTargets :", remainingCharacterIds)

        const remainingCharacters = data.characters.filter(character =>
          remainingCharacterIds.includes(character.characterId)
        );

        console.log("Remaining characters after filtering :", remainingCharacters)

        setScene(data);
        setCharacters(remainingCharacters);

      } catch(err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    } 
    
    loadScene();
  },[sceneId, gameSessionId]);

  
  if (loading) return <p>Loadind scene...</p>
  // console.log("Scene data: ",scene)
  if(error) return <p>New Error: {error}</p>


  // console.log("Scene data in game page: ",scene)




  function handleImageClick(event) {

      const image = event.currentTarget
      const bounds = image.getBoundingClientRect();
      
      const xPercent = ((event.clientX - bounds.left) / bounds.width) * 100;
      const yPercent = ((event.clientY - bounds.top) / bounds.height) * 100;

      setClickPosition({
          x: Number(xPercent.toFixed(2)),
          y: Number(yPercent.toFixed(2)),
      })

      setIsPopupOpen(true)

      // console.log("Clicked position:", { xPercent, yPercent});
  }

  function handlePopupClose() {
    setIsPopupOpen(false);
    setClickPosition(null);
  }


  async function handleCharacterSelect(selectedCharacter) {

    const submittedPosition = clickPosition

    const selectionData = {
        sceneId,
        gameSessionId: gameSessionId,
        character: selectedCharacter,
        clickedPosition: clickPosition,
    };

    // console.log("Selected Data:",selectionData)

      
    try {
      console.log("Sending guess for scene, sceneId before veify guess in game  :", sceneId);
      console.log("Selection data before veify guess in game :", selectionData);

      const result = await verifyGuess(sceneId, selectionData);
      // console.log("Result of verifyGeuss call : ", result)
      // console.log("result.alreadyFound of verifyGeuss call : ", result.alreadyFound)
      // console.log("Result.found of verifyGeuss call : ", result.found)
      // console.log("Result.foundAt of verifyGeuss call : ", result.foundAt)
      // console.log("result.remainigCount", result.remainingCount)
      // console.log("Result.remaingTargets of verifyGeuss call : ", result.remainingTargets)
      // console.log("Result.status of verifyGeuss call : ", result.status)

      if(result.status === "COMPLETED") {
        setIsGameCompleted(true);
        setFinalScore(result.score)
      }

      setFeedback({
        id: Date.now(),
        x: submittedPosition.x,
        y: submittedPosition.y,
        correct: Boolean(result.found)
      })

      const remainingCharacterIds = result.remainingTargets.map(target => target.characterId);
      console.log("Remaining character ids after verify guess :", remainingCharacterIds)


    const remainingCharacters = scene.characters.filter(character =>
    remainingCharacterIds.includes(character.characterId)
    );

      setCharacters(remainingCharacters);

      if (result.found) {
        // Display succes message 
        // alert(`You found ${selectedCharacter.character.name}`)
        // console.log(`You found ${selectedCharacter.character.name}!`);
        setCharacters((current) => 
        current.filter(
          (entry) => entry.characterId !== selectedCharacter.characterId
        ))
      } 
      console.log("Guess result:", result);
      // Handle the result (e.g., show a message to the user)
    } catch (error) {
      console.error("Error verifying guess:", error);
    } finally {
      setIsPopupOpen(false);
      setClickPosition(null)
    }
      

  }

  if (!scene) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-slate-900">scene not found</h1>
        <Link to="/" className="mt-5 inline-block text-blue-600 hover:underline">
          Back to scene selection
        </Link>
      </section>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
    {isGameCompleted && (
      <GameCompleted 
      score={finalScore}
      isAuthenticated={isAuthenticated}
       />
    )}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Find Waldo
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900 sm:text-4xl">
            {scene.name}
          </h1>
        </div>

        <Link
          to="/home"
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
        >
          Exit scene
        </Link>
      </div>

      <section className="rounded-2xl bg-slate-00 p-3 shadow-xl sm:p-1">-

        <div className="relative mx-auto flex min-h-[50vh] items-center justify-center overflow-hidden rounded-xl bg-slate-200">
          <div className="relative inline-block">
            <img
              src={getImageUrl(scene.imageUrl)}
              alt={scene.name}
              onClick={handleImageClick}
              className="block max-h-[75vh] w-auto max-w-full cursor-crosshair object-contain"
            />

            {clickPosition && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-red-500 bg-red-500/20 shadow-lg"
                style={{
                  left: `${clickPosition.x}%`,
                  top: `${clickPosition.y}%`,
                }}
              />
            )}

          <CharacterPopup
            isOpen={isPopupOpen}
            characters={characters}
            onClose={handlePopupClose}
            onSelect={handleCharacterSelect}
            clickPosition={clickPosition}
            />
            </div>
            {feedback && (
              <ClickFeedback
              key={feedback.id}
              x={feedback}
              y={feedback.y}
              correct={feedback.correct}
              onComplete={() => setFeedback(null)}
              />
            )}
        </div>
      </section>

      <p className="mt-4 text-center text-sm text-slate-600">
        Look closely, then click the character when you find them.
      </p>
    </main>
  );
}

export default Game;
