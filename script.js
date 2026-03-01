let sops = [
    { id: 1, name: "Learn Marketing", category: "Marketing", link: "https://www.forbes.com" },
    { id: 2, name: "vlog post", category: "Design", link: "https://artlist.io" },
    { id: 3, name: "Website Builder Guide", category: "IT/web", link: "https://www.wix.com" },
    { id: 4, name: "Learn coding", category: "Study", link: "https://www.tutorialspoint.com" },
    { id: 5, name: "google", category: "search", link: "https://www.google.com" },
    { id: 6, name: " HubSpot Courses", category: "marketing", link: "https://academy.hubspot.com"},
    { id: 7, name: "Design Basics (UI/UX)", category: "Website ", link: "https://www.interaction-design.org" },
    { id: 8, name: "Cybersecurity for Beginners", category: "it/web", link: "https://www.cybrary.it" },
    { id: 9, name: "W3Schools", category: "coding", link: "https://www.w3schools.com" },
    { id: 10, name: "Git & GitHub Basics", category: " Programming", link: "https://www.git-scm.com/docs/gittutoria" },
    // ... rest of your initial data
];

const container = document.getElementById('sop-container');
const ADMIN_PASSWORD = "450089"; // Set your admin password here

// Helper to verify admin access
function checkAdmin() {
    const pass = prompt("Enter Admin Password to proceed:");
    if (pass === ADMIN_PASSWORD) return true;
    alert("Access Denied: Incorrect Password.");
    return false;
}

function renderSOPs(data = sops) {
    container.innerHTML = '';
    data.forEach(sop => {
        const card = document.createElement('div');
        card.className = 'sop-card';
        card.innerHTML = `
            <div class="card-header">
                <span class="category-badge">${sop.category}</span>
                <div class="dropdown">
                    <button class="dropbtn"><i data-lucide="more-horizontal"></i></button>
                    <div class="dropdown-content">
                        <a href="#" onclick="handleEdit(${sop.id})"><i data-lucide="edit-3"></i> Edit</a>
                        <a href="#" class="delete-opt" onclick="handleArchive(${sop.id})"><i data-lucide="trash-2"></i> Archive</a>
                    </div>
                </div>
            </div>
            <div class="card-body">
                <h4>${sop.name}</h4>
                <p>Last updated: Recently</p>
            </div>
            <div class="card-actions">
                <a href="${sop.link}" target="_blank" class="btn-card btn-open">View Document</a>
            </div>
        `;
        container.appendChild(card);
    });
    lucide.createIcons();
}

function handleAddNew() {
    if(checkAdmin()) toggleModal();
}

function handleEdit(id) {
    if(checkAdmin()) openEditModal(id);
}

function handleArchive(id) {
    if(checkAdmin()) {
        sops = sops.filter(sop => sop.id !== id);
        renderSOPs();
    }
}

// ... keep toggleModal, saveSOP, openEditModal, filterSOPs logic but ensure they use handle functions
function toggleModal() {
    const modal = document.getElementById('sopModal');
    modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
}

function saveSOP() {
    const id = document.getElementById('editSopId').value;
    const name = document.getElementById('sopName').value;
    const category = document.getElementById('sopCategory').value;
    const link = document.getElementById('sopLink').value;

    if(name && link) {
        if(id) { 
            const index = sops.findIndex(s => s.id == id);
            sops[index] = { id: Number(id), name, category, link };
        } else { 
            sops.push({ id: Date.now(), name, category, link });
        }
        renderSOPs();
        toggleModal();
    }
}

function openEditModal(id) {
    const sop = sops.find(s => s.id === id);
    document.getElementById('modalTitle').innerText = "Edit SOP";
    document.getElementById('editSopId').value = id;
    document.getElementById('sopName').value = sop.name;
    document.getElementById('sopCategory').value = sop.category;
    document.getElementById('sopLink').value = sop.link;
    toggleModal();
}

function filterSOPs() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = sops.filter(sop => 
        sop.name.toLowerCase().includes(query) || 
        sop.category.toLowerCase().includes(query)
    );
    renderSOPs(filtered);
}

renderSOPs();