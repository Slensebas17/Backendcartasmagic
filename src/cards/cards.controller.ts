import { Controller, Get, Param, Post, Body, NotFoundException } from '@nestjs/common';
import { CardsService } from './cards.service';
import { Card } from './card.entity';

@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Get()
  findAll(): Card[] {
    return this.cardsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Card {
    const card = this.cardsService.findOne(Number(id));
    if (!card) {
      throw new NotFoundException(`Card with id ${id} not found`);
    }
    return card;
  }

  @Post()
  create(@Body() card: Card): Card {
    return this.cardsService.create(card);
  }
}
