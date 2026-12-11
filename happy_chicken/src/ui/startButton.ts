import { Play } from 'reicon';

export function createStartButton() {
    const startButton = Play({
        size: 100,
        color: 'white',
        weight: 'Filled',
        className: 'start-btn',
    });

    document.body.appendChild(startButton);

    return startButton;
}