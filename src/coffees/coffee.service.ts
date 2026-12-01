import { Injectable, NotFoundException } from '@nestjs/common';
import { Coffee } from './entities/coffee.entity.js';
import { CreateCoffeeDto } from './dto/create-coffee.dto.js';
import { UpdateCoffeeDto } from './dto/update-coffee.dto.js';

@Injectable()
export class CoffeeService {
  private coffees: Coffee[] = [
    {
      id: 1,
      name: 'Cappuccino',
      brand: 'Starbucks',
      flavors: ['Chocolate', 'Vanilla'],
    },
  ];

  addOne(newCoffee: CreateCoffeeDto): Coffee {
    const id = Math.max(0, ...this.coffees.map((coffee) => coffee.id)) + 1;
    const coffee = { ...newCoffee, id };
    this.coffees.push(coffee);
    return coffee;
  }

  findAll(): Coffee[] {
    return this.coffees;
  }

  findOne(id: string): Coffee {
    const coffee = this.coffees.find((coffee) => coffee.id === +id);
    if (!coffee) {
      throw new NotFoundException(`Coffee #${id} not found`);
    }
    return coffee;
  }

  updateOne(id: string, updatedData: Partial<UpdateCoffeeDto>): Coffee {
    const coffee = this.findOne(id);
    return Object.assign(coffee, updatedData);
  }

  deleteOne(id: string): void {
    const coffee = this.findOne(id);
    this.coffees.splice(this.coffees.indexOf(coffee), 1);
  }
}
