const API_URL = import.meta.env.VITE_API_URL;

export async function getScenes() {
    const response = await fetch(`${API_URL}/api/games/home`, {
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(`Api request failed: ${response.status}`);
    }
    return response.json()
}

export async function getSceneById(sceneId) {
    // console.log("Scene id in api get scene :", sceneId)

    const response = await fetch(`${API_URL}/api/games/scenes/${sceneId}`, {
        credentials: "include",
    });
    // console.log("get scene response :", response)

    if (!response.ok) {
        throw new Error(`Api get scene by id failed: ${response.status}`)
    }
    return response.json()
}

export const verifyGuess = async (sceneId,selectionData) => {
    console.log("Scene id in POST", sceneId)
    console.log("Selection data in verify guess: ", selectionData)

    const response = await fetch(
        `${API_URL}/api/games/scenes/${sceneId}/verify-guess`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify(selectionData),
        }
    );

    const data = await response.json();
    console.log("Verify guess response in api.js:", data)

    if (!response.ok) {
        throw new Error(data.message || "Failed to verify guess");
    }
    return data;
}

export async function startGame(sceneId) {

    const response = await fetch(`${API_URL}/api/games/scenes/${sceneId}/startGame`,
        {
            method: "POST",
            credentials: "include",
        }
    )

    if (!response.ok) {
        throw new Error(`Failed to start game: ${response.status}`);
    }
    const data = await response.json()
    console.log("Start game response data in api.js:", data)

    return data
}



// Get remaining targets output look like this: [{ sceneCharacterId: 1, characterId: 1 }, { sceneCharacterId: 2, characterId: 2 }]
export  async function getRemainingTargets(gameSessionId) {
    console.log("Game session id in getRemainingTargets :", gameSessionId)
    
    const response = await fetch(`${API_URL}/api/games/gameSession/${gameSessionId}/remainingTargets`, {
        credentials: "include",
    })

    console.log("Remaining targets response in api.js:", response)

    if (!response.ok) {
        throw new Error(`Failed to get remaining targets: ${response.status}`);
    }
    const data = await response.json()
    console.log("Remaining targets response data in api.js:", data)

    return data
}

export async function creatUser(userDetails) {
    console.log("Create user details: ", userDetails)

    const response = await fetch(`${API_URL}/api/user/createUser`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            
        },
        
        body: JSON.stringify(userDetails)
    })

    console.log("Create user response: ",response)

    if (!response.ok) {
        throw new Error(`Failed to create User: ${response.status}`)
    }
    return await response.json();
}

export async function loginUser(userDetails) {
    console.log("Login api user credentials :", userDetails);

    const response = await(fetch(`${API_URL}/api/user/loginUser`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
            
        },
        credentials: "include",
        body: JSON.stringify(userDetails)

    }))
    
    const data = await response.json()

    console.log("Login user response: ", data)

    if (!response.ok) {
        throw new Error(data.message || "Login Failed");
    }
    return await data;
}

export async function getUserData() {

    const response = await(fetch(`${API_URL}/api/user/stats`, {
        credentials: "include"
    }))

    console.log("Get user data response: ", response)

    const data = await response.json();

    if (!response.ok) {
        throw new Error("User data not found")
    }
    return await data
}

export async function getLeaderboard() {
    const response = await(fetch(`${API_URL}/api/user/ranked`, {
        credentials: "include"
    }))

    
    const data = await response.json()
    console.log("Get Ranked response: ", data)

    if (!response.ok) {
        throw new Error("User data not found")
    }
    return await data.leaderboard
}