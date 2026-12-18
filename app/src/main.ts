import { loadAssets } from './assets';
import { runAudioDebug, startAudio, unlockOnFirstGesture } from './audio';
import { SCREEN_H, SCREEN_W } from './core/constants';
import { Input } from './core/input';
import { startLoop, startTimerLoop } from './core/loop';
import { create2dContext, fitCanvas } from './core/renderer';
import { KeyScript } from './core/script';
import { SceneStack } from './core/scene';
import { BOOKS, LEVELS, isValidPosition, newChapterGame, newGameAt } from './content';
import { GameScene } from './scenes/game-scene';
import { TitleScene } from './scenes/title-scene';
import { browserStorage, migrateLegacySave } from './state/slots';
import type { GameContext } from './scenes/context';

async function main(): Promise<void> {
  const canvas = document.getElementById('game');
  if (!(canvas instanceof HTMLCanvasElement)) throw new Error('Canvas #game introuvable');
  canvas.width = SCREEN_W;
  canvas.height = SCREEN_H;
  const ctx2d = create2dContext(canvas);
  fitCanvas(canvas);
  window.addEventListener('resize', () => fitCanvas(canvas));

  const input = new Input();
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (input.handles(e.key)) e.preventDefault();
    input.keyDown(e.key, e.repeat);
  });
  window.addEventListener('keyup', (e) => input.keyUp(e.key));
  window.addEventListener('blur', () => input.releaseAll());

  const stack = new SceneStack();
  const storage = browserStorage();
  migrateLegacySave(storage, isValidPosition, Date.now()); // ancienne sauvegarde unique de la v0 -> emplacement 1
  const audio = startAudio(storage);
  unlockOnFirstGesture(audio.manager);
  if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('audiodebug')) void runAudioDebug(audio);
  const game: GameContext = {
    stack,
    assets: await loadAssets(),
    audio: audio.manager,
    storage,
    now: Date.now,
    openGame: (state, checkpoints) => stack.replace(new GameScene(game, state, [], Math.random, checkpoints)),
    openTitle: () => {
      audio.manager.stopMusic();
      stack.replace(new TitleScene(game));
    },
  };

  // `?autostart=chN` lance le chapitre N (état d'entrée du livre) ; `?autostart=hotel|abbaye` saute l'accueil (captures d'écran de test) ;
  // `?keys=ArrowRight:16,Enter` rejoue des touches (voir core/script.ts).
  const params = new URLSearchParams(window.location.search);
  const autostart = `sandbox_${params.get('autostart') ?? ''}`;
  const companions = (params.get('party') ?? '').split(',').filter(Boolean);
  const chapter = params.get('autostart') ?? '';
  const first = BOOKS.has(chapter)
    ? new GameScene(game, newChapterGame(chapter))
    : LEVELS.has(autostart)
      ? new GameScene(game, newGameAt(autostart), companions)
      : new TitleScene(game);
  stack.push(first);
  // `?autostart=abbaye&battle` lance directement l'embuscade ; `&party=hugues_de_fer,averroes` ajoute des compagnons.
  if (first instanceof GameScene && params.has('battle')) first.startAmbush();
  const script = params.has('keys') ? new KeyScript(params.get('keys') ?? '') : undefined;

  // Avec `?keys=` (captures headless), boucle à timer : rAF n'avance pas en temps virtuel.
  (script ? startTimerLoop : startLoop)(
    () => {
      script?.update(input);
      stack.update(input);
      input.endTick();
    },
    () => stack.render(ctx2d),
  );
}

main().catch((error: unknown) => {
  document.body.textContent = `Erreur au démarrage : ${error instanceof Error ? error.message : String(error)}`;
  document.body.style.color = '#fff';
});
