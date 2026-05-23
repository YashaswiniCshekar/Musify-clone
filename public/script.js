
const songs = [
    {
        title: "Sathiya",
        language: "Hindi",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f",
        audio: "music/sathiya.mp3"
    },
    {
        title: "Paravashanadenu",
        language: "Kannada",
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
        audio: "music/paravashanadenu.mp3"
    },
    {
        title: "Shape Of You",
        language: "English",
        image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81",
        audio: "music/shapeofyou.mp3"
    },
    {
        title: "Pavizha Mazha",
        language: "Telugu",
        image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76",
        audio: "music/pavizhamazha.mp3"
    }
];

const songsContainer = document.getElementById('songsContainer');
const audioPlayer = document.getElementById('audioPlayer');
const nowPlaying = document.getElementById('nowPlaying');

function displaySongs(songList) {
    songsContainer.innerHTML = '';

    songList.forEach(song => {
        const card = document.createElement('div');
        card.className = 'song-card';

        card.innerHTML = `
            <img src="${song.image}">
            <h3>${song.title}</h3>
            <p>${song.language}</p>
            <button onclick="playSong('${song.audio}', '${song.title}')">Play</button>
        `;

        songsContainer.appendChild(card);
    });
}

function playSong(audio, title) {
    audioPlayer.src = audio;
    audioPlayer.play();
    nowPlaying.textContent = `Now Playing: ${title}`;
}

document.getElementById('search').addEventListener('input', (e) => {
    const filtered = songs.filter(song =>
        song.title.toLowerCase().includes(e.target.value.toLowerCase()) ||
        song.language.toLowerCase().includes(e.target.value.toLowerCase())
    );

    displaySongs(filtered);
});

displaySongs(songs);