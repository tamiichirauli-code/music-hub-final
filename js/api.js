
export async function fetchMusicData() {
    const loader = document.getElementById('loader');
    
    
    const myMusic = [
        { id: 1, title: "Jazz Mood", artist: "Louis Armstrong", genre: "Jazz", img: "../foto/jazz.jpg" },
        { id: 2, title: "Classical Night", artist: "Beethoven", genre: "Classical", img: "../foto/beethoven.jpg" },
        { id: 3, title: "Pop Wave", artist: "Dua Lipa", genre: "Pop", img: "../foto/PopWave.jpg" },
        { id: 4, title: "Rock Anthem", artist: "Queen", genre: "Rock", img: "../foto/Queen.jpg" },
        { id: 5, title: "Respect", artist: "Aretha Franklin", genre: "R&B", img: "../foto/Respect.jpg" },
        { id: 6, title: "Titanium", artist: "David Guetta", genre: "House", img: "../foto/guetta.jpg" },
        { id: 7, title: "Halo", artist: "Beyoncé", genre: "R&B",img: "../foto/R&Bbeyonce.jpg" },
        { id: 8, title: "If I Ain't Got You", artist: "Alicia Keys", genre: "R&B", img: "../foto/R&Balicia.jpg" },
        { id: 9, title: "Your Love", artist: "Frankie Knuckles", genre: "House", img: "../foto/FrankieKnuckles.jpg" },
        { id: 10, title: "Hit the Road Jack", artist: "Ray Charles", genre: "R&B", img: "../foto/RayCharles.jpg"},
        { id: 11, title: "Around the World", artist: "Daft Punk", genre: "House", img: "../foto/DaftPunk.jpg"},
        { id: 5, title: "Georgian Songs", artist: "Gogi Dolidze", genre: "Folk", img: "../foto/GogiDolidze.jpg" }
    ];

    try {
        if (loader) loader.classList.remove('hidden');

        
        const blob = new Blob([JSON.stringify(myMusic)], { type: 'application/json' });
        const fakeUrl = URL.createObjectURL(blob);

        const response = await fetch(fakeUrl);
        const data = await response.json();

        return data.map(item => ({
            ...item,
            title: item.title.toUpperCase()
        }));
         } catch (error) {
        console.error("შეცდომა:", error);
        return [];
    } finally {
        if (loader) {
            
            setTimeout(() => loader.classList.add('hidden'), 800);
        }
    }
}