const songs = Array.from(document.querySelectorAll('audio'))
const playButtons = document.querySelectorAll('main button') 
const duration = document.querySelectorAll('.audio-length')
const toolbarBtns = document.querySelectorAll('.toolbar button')
const progressBar = document.querySelector('.progress-bar')
const pauseItBtn = document.querySelector('#pause-it').firstElementChild

let playingSong = songs[0]
let playingSongIndex = 0

duration.forEach((songDuration, i) => {
    songs[i].addEventListener('loadedmetadata', () => {
        songDuration.innerText = (songs[i].duration / 60).toFixed(2) + ' min'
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
            progressBar.value = (song.currentTime / song.duration) * 100
        }
    }
}

function updateUI(song) {
    const btn = document.getElementById(song.id + 'btn')
    if (btn) {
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
    updateUI(song)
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
                    btn.firstElementChild.classList.add('fa-play')
                    btn.firstElementChild.classList.remove('fa-pause')
                } else {
                    playingSong.play()
                    attachProgress(playingSong)

                    pauseItBtn.classList.remove('fa-play')
                    pauseItBtn.classList.add('fa-pause')

                    const btn = document.getElementById(playingSong.id + 'btn')
                    btn.firstElementChild.classList.remove('fa-play')
                    btn.firstElementChild.classList.add('fa-pause')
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
        playingSong.currentTime =
            (progressBar.value / 100) * playingSong.duration
    }
})