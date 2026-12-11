export function createScoreCounter() {
  let counter = 0;

  const cloudSvg = `
    <div class="score-cloud">
      <svg viewBox="0 0 105 105">
        <path d="M 25,60
                a 20,20 1 0,0 0,40
                h 50
                a 20,20 1 0,0 0,-40
                a 10,10 1 0,0 -15,-10
                a 15,15 1 0,0 -35,10
                z" />
        <text x="50" y="80" text-anchor="middle" id="score">0</text>
      </svg>
    </div>
  `;

  const container = document.createElement('div');
  container.innerHTML = cloudSvg;

  const scoreCounter = container.firstElementChild as SVGSVGElement;
  const scoreText = scoreCounter.querySelector('#score')!;

  document.body.appendChild(scoreCounter);

  const changeScore = (count: number) => {
    counter = count;
    scoreText.textContent = String(counter);
  };

  return { scoreCounter, changeScore };
}
