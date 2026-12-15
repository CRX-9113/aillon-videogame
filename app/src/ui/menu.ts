export interface MenuItem<Id extends string = string> {
  id: Id;
  label: string;
  /** Grisé quand faux. L'entrée reste sélectionnable : l'appelant affiche alors un message. */
  enabled: boolean;
}

/** Liste verticale avec curseur ▶ qui boucle en haut/bas. */
export class Menu<Id extends string = string> {
  index = 0;

  constructor(readonly items: readonly MenuItem<Id>[]) {}

  move(delta: 1 | -1): void {
    const n = this.items.length;
    if (n > 0) this.index = (this.index + delta + n) % n;
  }

  get selected(): MenuItem<Id> | undefined {
    return this.items[this.index];
  }
}
