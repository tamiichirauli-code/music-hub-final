
export function renderCards(data, container) {
    if (!container) return;
    container.innerHTML = data.map(item => `
        <div class="music-card">
            <img src="${item.img}" alt="${item.title}">
            <h3>${item.title}</h3>
            <p>${item.artist}</p>
            <span class="genre-tag">${item.genre}</span>
            <div class="card-btns">
                <button class="play-btn filter-btn" date-id="${item.id}">play</button>
                <button class="fav-btn" data-id="${item.id}">❤️ ფავორიტი</button>
                <button class="delete-btn filter-btn" data-id="${item.id}">წაშლა 🗑</button>
            </div>
        </div>
    `).join('');
}

export function updateGreeting(name, userInfo, welcomeTitle) {
    if (name) {
        if (userInfo) userInfo.innerHTML = `მოგესალმებით, <b>${name}</b>`;
        if (welcomeTitle) welcomeTitle.innerText = `გამარჯობა, ${name}! შენი მუსიკალური სამყარო`;
    }
}