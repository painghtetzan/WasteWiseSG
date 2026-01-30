const API_URL = "https://c346-ca2-web.onrender.com"

export async function getActivities() {
    const res = await fetch(`${API_URL}/allactivities`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}

export function addActivity(activity) {
    return fetch(`${API_URL}/addactivity`, {
        method: "POST",
        headers: {"Content-Type": "application/json",},
        body: JSON.stringify(activity),
    });
}

export function updateActivity(id, activity) {
    return fetch(`${API_URL}/updateactivity/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(activity),
    });
}

export function deleteActivity(id) {
    return fetch(`${API_URL}/deleteactivity/${id}`, {
        method: "DELETE",
    });
}

export async function allPoints() {
    const res = await fetch(`${API_URL}/allpoints`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}