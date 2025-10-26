import { Injectable } from '@nestjs/common';

@Injectable()
export class CitiesService {
  private cities = [
    { id: 1, name: 'Tokio' },
    { id: 2, name: 'Atenas' },
  ];

  findAll() {
    return this.cities;
  }
}
