import { VolumeUp, VolumeX } from 'reicon';

export function createSoundButtons(audioPlayer: HTMLAudioElement) {
    const playButton = VolumeUp({
        size: 40,
        color: 'white',
        weight: 'Outline',
        className: 'volume-icon up',
    });

    const pauseButton = VolumeX({
        size: 40,
        color: 'white',
        weight: 'Outline',
        className: 'volume-icon down',
    });

    document.body.appendChild(playButton);
    document.body.appendChild(pauseButton);

    playButton.addEventListener('click', () => {
        audioPlayer.pause();

        playButton.style.visibility = 'hidden';
        pauseButton.style.visibility = 'visible';
    });

    pauseButton.addEventListener('click', () => {
        audioPlayer.play().catch(console.error);

        pauseButton.style.visibility = 'hidden';
        playButton.style.visibility = 'visible';
    });

    return { playButton, pauseButton };
}