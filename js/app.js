import { fetchMusicData } from './api.js';
import { renderCards, updateGreeting } from './ui.js';

document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('music-container');
    const saveBtn = document.getElementById('save-user-btn');
    const nameInput = document.getElementById('username-input');
    const userInfo = document.getElementById('user-info');
    const welcomeTitle = document.getElementById('welcome-title');

   
    const savedName = localStorage.getItem('musicUser');
    updateGreeting(savedName, userInfo, welcomeTitle);

    
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            const name = nameInput.value.trim();
            if (name !== "") {
                localStorage.setItem('musicUser', name);
                updateGreeting(name, userInfo, welcomeTitle);
                nameInput.value = '';
            } else {
                alert("გთხოვთ შეიყვანოთ სახელი!");
            }
        });
    }
    const musicData = await fetchMusicData();
    renderCards(musicData, container);

    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    if (container) {
        container.addEventListener('click', (e) => {
            
            if (e.target.classList.contains('fav-btn')) {
                const id = Number(e.target.dataset.id);
                const song = musicData.find(item => item.id === id);
                
                if (song && !favorites.some(f => f.id === id)) {
                    favorites.push(song);
                    localStorage.setItem('favorites', JSON.stringify(favorites));
                    displayFavorites();
                }
            }

            if (e.target.classList.contains('delete-btn')) {
                const id = Number(e.target.dataset.id);
                favorites = favorites.filter(item => item.id !== id);
                localStorage.setItem('favorites', JSON.stringify(favorites));
                displayFavorites();
                 }
        });
    }
    
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedGenre = button.getAttribute('data-genre')?.toLowerCase();

            
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            if (selectedGenre === 'all') {
                renderCards(musicData, container);
            } else {
                const filteredData = musicData.filter(item => 
                    item.genre.toLowerCase() === selectedGenre
                );
                renderCards(filteredData, container);
            }
        });
    });
});

function displayFavorites() {
    const favContainer = document.getElementById('favorites-container');
    const favSummary = document.getElementById('fav-summary');
    if (!favContainer) return;

    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    
    const totalSongs = favorites.reduce((acc) => acc + 1, 0);

    if (favSummary) {
        favSummary.innerHTML = `<h3>თქვენს ფლეილისტშია: ${totalSongs} სიმღერა</h3>`;
    }
    favContainer.innerHTML = '';

    favorites.forEach(item => {
        favContainer.innerHTML += `
            <div class="music-card">
            <div class="card-img-container">
                <img src="${item.img}" alt="${item.title}">
            </div>
            <div class="card-info">
                <h3>${item.title}</h3>
                <p>${item.artist}</p>
                <button class="delete-btn" data-id="${item.id}">წაშლა</button>
            </div>
            </div>
        `;
    });
}
const favContainer = document.getElementById('favorites-container');
if (favContainer) {
    favContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const id = Number(e.target.dataset.id);
            let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            
            
            favorites = favorites.filter(item => item.id !== id);
            
            
            localStorage.setItem('favorites', JSON.stringify(favorites));
            
            
            displayFavorites();
        }
    });
}
displayFavorites();

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('contact-email').value.trim();
        const msg = document.getElementById('contact-msg').value.trim();

        if (email === "" || msg === "") {
            alert("გთხოვთ, შეავსოთ ყველა ველი!");
        } else {
            alert(`შეტყობინება წარმატებით გაიგზავნა!`);
            contactForm.reset();
        }
    }); 
} 