import { Injectable } from '@nestjs/common';
import { Card } from './card.entity';

@Injectable()
export class CardsService {
  private cards: Card[] = [
    {
      id: 1,
      name: 'Dragón de Fuego',
      typeId: 1,
      powerLevel: 95,
      cityId: 1,
      imageUrl: 'https://example.com/dragon.jpg',
    },
    {
      id: 2,
      name: 'Guerrero de Tierra',
      typeId: 2,
      powerLevel: 80,
      cityId: 2,
      imageUrl: 'https://example.com/earth-warrior.jpg',
    },
  ];

  findAll(): Card[] {
    return this.cards;
  }

  findOne(id: number): Card | undefined {
  return this.cards.find(card => card.id === id);
}

  create(card: Card): Card {
    this.cards.push(card);
    return card;
  }
}
