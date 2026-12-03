import { get } from "svelte/store";
import { BASE_URL } from "../stores/environmentVariables";

export async function fetchGet(endpoint) {
    const response = await fetch(get(BASE_URL) + endpoint, {
        credentials: 'include'
    });
    return await response.json();
}

export async function fetchPost(endpoint, body) {
    const response = await fetch(get(BASE_URL) + endpoint, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error);
    }

    return result;
}