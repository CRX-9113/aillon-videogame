// Mesure du coût runtime d'une image de jeu : rendu de la scène dans un canvas 2D à la résolution cuite.
// `flush` force la fin du rendu (lecture d'un pixel) pour ne pas mesurer seulement la mise en file des commandes.
export function measureFrame(build, mode, frames = 150) {
  const { V, scene } = build;
  const c = document.createElement('canvas'); c.width = 320 * V.S; c.height = 240 * V.S;
  const ctx = c.getContext('2d');
  const run = () => (mode === 'baked' ? scene.renderBaked(ctx) : scene.render(ctx));
  for (let i = 0; i < 15; i++) run();
  ctx.getImageData(0, 0, 1, 1);
  const submit = [], full = [];
  for (let i = 0; i < frames; i++) {
    const t0 = performance.now(); run(); const t1 = performance.now(); ctx.getImageData(0, 0, 1, 1); const t2 = performance.now();
    submit.push(t1 - t0); full.push(t2 - t0);
  }
  const med = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
  return { submitMs: med(submit), flushMs: med(full), draws: scene.countDraws(mode), frames };
}
