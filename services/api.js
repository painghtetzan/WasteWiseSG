const API_URL = "https://c346ca2myowntestserver.onrender.com"

export async function getActivities() {
    const res = await fetch(`${API_URL}/allactivities`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}

export async function addActivity(activity) {
    const res = await fetch(`${API_URL}/addactivity`, {
        method: "POST",
        headers: {"Content-Type": "application/json",},
        body: JSON.stringify(activity),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}

export async function updateActivity(id, activity) {
    const res = await fetch(`${API_URL}/updateactivity/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(activity),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}

export async function deleteActivity(id) {
    const res = await fetch(`${API_URL}/deleteactivity/${id}`, {
        method: "DELETE",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}

export async function allPoints() {
    const res = await fetch(`${API_URL}/allpoints`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}