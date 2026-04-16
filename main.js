const songs = Array.from(document.querySelectorAll('audio'))
const playButtons = document.querySelectorAll('.play-btn') 
const duration = document.querySelectorAll('.audio-length')
const toolbarBtns = document.querySelectorAll('.player-controls button:not(.extra-controls button)')
const progressBar = document.querySelector('.seek-bar')
const pauseItBtn = document.querySelector('#pause-it').firstElementChild
const currentTimeEl = document.getElementById('current-time')
const totalTimeEl = document.getElementById('total-time')

let playingSong = songs[0]
let playingSongIndex = 0

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Format duration on load
duration.forEach((songDuration, i) => {
    songs[i].addEventListener('loadedmetadata', () => {
        songDuration.innerText = formatTime(songs[i].duration)
    })
})

function stopSongs() {
    songs.forEach(song => {
        song.pause()
        song.currentTime = 0
    })

    playButtons.forEach(btn => {
        const icon = btn.firstElementChild
        icon.classList.add('fa-play')
        icon.classList.remove('fa-pause')
    })

    pauseItBtn.classList.add('fa-play')
    pauseItBtn.classList.remove('fa-pause')
}

function attachProgress(song) {
    song.ontimeupdate = () => {
        if (song.duration) {
            const percent = (song.currentTime / song.duration) * 100;
            progressBar.value = percent;
            
            progressBar.style.backgroundImage = `linear-gradient(to right, var(--primary) ${percent}%, var(--surface-container-highest) ${percent}%)`;
            
            currentTimeEl.innerText = formatTime(song.currentTime);
            totalTimeEl.innerText = formatTime(song.duration);
        }
    }
}

function updateNowPlayingUI(song) {
    const btn = document.getElementById(song.id + 'btn')
    if (btn) {
        const li = btn.closest('.song-item')
        if (li) {
            const imgSrc = li.querySelector('.song-thumb').src
            const title = li.querySelector('.title-md').innerText
            const artist = li.querySelector('.song-details .label-md').innerText
            
            document.getElementById('np-art').src = imgSrc
            document.getElementById('np-title').innerText = title
            document.getElementById('np-artist').innerText = artist
            
            document.querySelectorAll('.song-item').forEach(el => el.classList.remove('active'))
            li.classList.add('active')
        }
        
        const icon = btn.firstElementChild
        icon.classList.remove('fa-play')
        icon.classList.add('fa-pause')
    }

    pauseItBtn.classList.remove('fa-play')
    pauseItBtn.classList.add('fa-pause')
}

function playSong(song) {
    stopSongs()

    playingSong = song
    playingSongIndex = songs.indexOf(song)

    song.play()
    attachProgress(song)
    updateNowPlayingUI(song)
}

playButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const icon = btn.firstElementChild
        const songId = btn.id.replace('btn', '')
        const song = document.getElementById(songId)

        if (icon.classList.contains('fa-play')) {
            playSong(song)
        } else {
            song.pause()

            icon.classList.remove('fa-pause')
            icon.classList.add('fa-play')

            pauseItBtn.classList.remove('fa-pause')
            pauseItBtn.classList.add('fa-play')
        }
    })
})

toolbarBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        switch (btn.id) {
            case 'play-prev':
                if (playingSongIndex > 0) {
                    playSong(songs[playingSongIndex - 1])
                } else {
                    playSong(songs[songs.length - 1])
                }
                break

            case 'pause-it':
                if (pauseItBtn.classList.contains('fa-pause')) {
                    playingSong.pause()
                    pauseItBtn.classList.remove('fa-pause')
                    pauseItBtn.classList.add('fa-play')

                    const btn = document.getElementById(playingSong.id + 'btn')
                    if(btn) {
                        btn.firstElementChild.classList.add('fa-play')
                        btn.firstElementChild.classList.remove('fa-pause')
                    }
                } else {
                    if (playingSong.currentTime === 0) {
                        playSong(playingSong);
                    } else {
                        playingSong.play()
                        attachProgress(playingSong)

                        pauseItBtn.classList.remove('fa-play')
                        pauseItBtn.classList.add('fa-pause')

                        const btn = document.getElementById(playingSong.id + 'btn')
                        if(btn) {
                            btn.firstElementChild.classList.remove('fa-play')
                            btn.firstElementChild.classList.add('fa-pause')
                        }
                    }
                }
                break

            case 'play-next':
                if (playingSongIndex < songs.length - 1) {
                    playSong(songs[playingSongIndex + 1])
                } else {
                    playSong(songs[0])
                }
                break
        }
    })
})

progressBar.addEventListener('input', () => {
    if (playingSong.duration) {
        const newVal = progressBar.value;
        playingSong.currentTime = (newVal / 100) * playingSong.duration;
        progressBar.style.backgroundImage = `linear-gradient(to right, var(--primary) ${newVal}%, var(--surface-container-highest) ${newVal}%)`;
    }
})