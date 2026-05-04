const players = [
    { id: 1, name: "Unai Simón", number: 1, birthdate: "11/06/1997", position: "Portero" },
    { id: 2, name: "Dani Vivian", number: 3, birthdate: "05/07/1999", position: "Defensa" },
    { id: 3, name: "Oihan Sancet", number: 8, birthdate: "25/04/2000", position: "Centrocampista" },
    { id: 4, name: "Iñaki Williams", number: 9, birthdate: "15/06/1994", position: "Delantero" },
    { id: 5, name: "Nico Williams", number: 11, birthdate: "12/07/2002", position: "Delantero" }
];

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

function calculateAge(birthdate) {
    const parts = birthdate.split('/');
    // format DD/MM/YYYY
    const dob = new Date(parts[2], parts[1] - 1, parts[0]);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    return age;
}

function renderPlayers() {
    const grid = document.getElementById('playersGrid');
    const list = document.getElementById('playersList');
    
    grid.innerHTML = '';
    list.innerHTML = '';
    
    players.forEach((player, index) => {
        // Staggered animation delay
        const delay = index * 0.1;
        const age = calculateAge(player.birthdate);
        
        // Grid Card
        const gridCard = document.createElement('div');
        gridCard.className = 'player-card';
        gridCard.style.animationDelay = `${delay}s`;
        
        gridCard.innerHTML = `
            <div class="player-number">${player.number}</div>
            <div class="player-header">
                <div class="player-avatar">${getInitials(player.name)}</div>
                <div class="player-info">
                    <h2>${player.name}</h2>
                    <p>${player.position}</p>
                </div>
            </div>
            <div class="player-details">
                <div class="detail-item">
                    <span class="detail-label">Nacimiento</span>
                    <span class="detail-value">${player.birthdate}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Edad</span>
                    <span class="detail-value">${age} años</span>
                </div>
            </div>
        `;
        grid.appendChild(gridCard);

        // List Item
        const listCard = document.createElement('div');
        listCard.className = 'list-item';
        listCard.style.animationDelay = `${delay}s`;
        
        listCard.innerHTML = `
            <div class="player-number">${player.number}</div>
            <div class="player-header">
                <div class="player-avatar" style="width: 60px; height: 60px; font-size: 1.5rem;">${getInitials(player.name)}</div>
                <div class="player-info">
                    <h2>${player.name}</h2>
                    <p>${player.position}</p>
                </div>
            </div>
            <div class="player-details">
                <div class="detail-item">
                    <span class="detail-label">Nacimiento</span>
                    <span class="detail-value">${player.birthdate}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Edad</span>
                    <span class="detail-value">${age} años</span>
                </div>
            </div>
        `;
        list.appendChild(listCard);
    });
}

function setupTabs() {
    const tabs = document.querySelectorAll('.view-tab');
    const gridView = document.getElementById('playersGrid');
    const listView = document.getElementById('playersList');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const view = tab.getAttribute('data-view');
            if (view === 'grid') {
                gridView.classList.add('active-view');
                listView.classList.remove('active-view');
            } else {
                listView.classList.add('active-view');
                gridView.classList.remove('active-view');
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderPlayers();
    setupTabs();
});
