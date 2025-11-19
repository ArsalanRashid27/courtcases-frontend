document.getElementById("searchInput").addEventListener("input", liveSearch);
document.getElementById("searchBtn").addEventListener("click", liveSearch);

const API_BASE = "https://court-backend-v1p0.onrender.com";  // ✔ correct backend URL
const resultsDiv = document.getElementById("results");


// LIVE SEARCH FUNCTION
async function liveSearch() {
    let query = document.getElementById("searchInput").value.trim();
    if (query.length < 1) {
        resultsDiv.innerHTML = "";
        return;
    }

    const res = await fetch(`${API_BASE}/api/search?query=${query}`);
    const data = await res.json();

    resultsDiv.innerHTML = "";

    data.forEach(c => {
        resultsDiv.innerHTML += `
            <div class="result-card" id="card-${c._id}">
                <div class="card-header">
                    <h3><span class="case-badge">${c.CaseNumber}</span></h3>
                    <span class="delete-btn" onclick="deleteCase('${c._id}')">🗑️</span>
                </div>
                <p><b>Parties:</b> ${c.Parties}</p>
                <p><b>Petitioner Advocate:</b> ${c.PetitionerAdvocate}</p>
                <p><b>Respondent Advocate:</b> ${c.RespondentAdvocate}</p>
            </div>
        `;
    });
}



// DELETE CASE
async function deleteCase(id) {

    if (!confirm("Delete this case?")) return;

    const res = await fetch(`${API_BASE}/api/deletecase/${id}`, {
        method: "DELETE"
    });

    if (res.ok) {
        document.getElementById(`card-${id}`).remove();
        alert("Case deleted!");
    }
}



// ADD CASE MODAL
const modal = document.getElementById("addModal");
document.getElementById("openAddModal").onclick = () => modal.classList.remove("hidden");
document.getElementById("cancelAdd").onclick = () => modal.classList.add("hidden");



// SAVE CASE
document.getElementById("saveCaseBtn").onclick = async () => {
    const body = {
        CaseNumber: document.getElementById("newCaseNumber").value,
        Parties: document.getElementById("newParties").value,
        PetitionerAdvocate: document.getElementById("newPetitioner").value,
        RespondentAdvocate: document.getElementById("newRespondent").value
    };

    const res = await fetch(`${API_BASE}/api/addcase`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });

    if (res.ok) {
        alert("Case Added Successfully!");
        modal.classList.add("hidden");
    }
};
