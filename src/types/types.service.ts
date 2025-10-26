import { Injectable } from '@nestjs/common';

@Injectable()
export class TypesService {
  private types = [
    { id: 1, name: 'Fuego' },
    { id: 2, name: 'Tierra' },
    { id: 3, name: 'Aire' },
  ];

  findAll() {
    return this.types;
  }
}
