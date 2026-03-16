import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from './models/card';
import { deck } from '../database/database';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('deck');
  myDeck: Card[] = [...deck];
  currentCard?: Card;

  constructor() {
    this.comprar();
  }

  public comprar() {
    if (this.myDeck.length > 0) {
      this.currentCard = this.myDeck.pop();
    }
  }

  public reiniciar() {
    this.myDeck = [...deck];
    this.currentCard = this.myDeck.pop();
  }
}
