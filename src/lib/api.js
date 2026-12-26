const API_URL = import.meta.env.VITE_API_URL;

// export async function getScenes() {
//     const response = await fetch(`${API_URL}/api/games/home`, {
//         credentials: "include",
//     });

//     if (!response.ok) {
//         throw new Error(`Api request failed: ${response.status}`);
//     }
//     return response.json()
// }

// export async function getUserData() {

//     const response = await(fetch(`${API_URL}/api/user/stats`, {
//         credentials: "include"
//     }))

//     console.log("Get user data response: ", response)

//     const data = await response.json();

//     if (!response.ok) {
//         throw new Error("User data not found")
//     }
//     return await data
// }


// export async function getHomePageData() {
//     const [scenesResponse, userResponse] = await Promise.all([
//         fetch(`${API_URL}/api/games/home`, { credentials: "include" }),
//         fetch(`${API_URL}/api/user/stats`, { credentials: "include" }),
//     ]);

//     if (!scenesResponse.ok) {
//         throw new Error(`Api request failed: ${scenesResponse.status}`);
//     }
//     if (!userResponse.ok) {
//         throw new Error(`Api request failed: ${userResponse.status}`);
//     }

//     const [scenesData, userData] = await Promise.all([
//         scenesResponse.json(),
//         userResponse.json(),
//     ]);

//     return { scenesData, userData };
// }

 const getGuestTokenHeaders = () => {
    const guestToken = sessionStorage.getItem("guestToken");

    return guestToken
        ? { "x-guest-token": guestToken }
        : {};
};

export async function getHomePageData() {
    const results = await Promise.allSettled([
        fetch(`${API_URL}/api/games/home`, { credentials: "include" }),
        fetch(`${API_URL}/api/user/stats`, { credentials: "include" }),
    ]);

    const [scenesResult, userResult] = results;
    console.log("Scenes result scenes:", scenesResult);
    console.log("User result:", userResult);

    if (scenesResult.status === "rejected") {
        throw scenesResult.reason;
    }

    const scenesResponse = scenesResult.value;

    if (!scenesResponse.ok) {
        throw new Error(`Scenes request failed: ${scenesResponse.status}`);
    }

    const scenesData = await scenesResponse.json();

    let userData = null;

    if (userResult.status === "fulfilled" && userResult.value.ok) {
        userData = await userResult.value.json();
    }

    return { scenesData, userData };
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
                ...getGuestTokenHeaders()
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
        headers: {
            ...getGuestTokenHeaders()
        },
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

export async function createUser(userDetails) {
    console.log("Create user details: ", userDetails.email)

    const response = await fetch(`${API_URL}/api/user/createUser`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            
        },
        credentials: "include",
        
        body: JSON.stringify(userDetails)
    })

    console.log("Create user response: ",response)

    if (!response.ok) {
        throw new Error(`Failed to create User: ${response.status}`)
    }
    return await response.json();
}

export async function loginUser(userDetails) {
    console.log("Login api user credentials :", userDetails.email);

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

export async function claimGuestSession(guestToken) {
    const response = await fetch(`${API_URL}/api/games/claim`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({guestToken})
    });

    const data = await response.json();

    if(!response.ok) {
        throw new Error(data.message || "Failed to claim guest session");
    }

    return data;
}

export const getImageUrl = (imagePath) => {
    if (!imagePath) return "";

    return new URL(imagePath, API_URL).toString();
};