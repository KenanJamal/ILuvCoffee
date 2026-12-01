import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CoffeeService } from './coffee.service.js';
import { Coffee } from './entities/coffee.entity.js';
import { CreateCoffeeDto } from './dto/create-coffee.dto.js';
import { UpdateCoffeeDto } from './dto/update-coffee.dto.js';

@Controller('coffee')
export class CoffeeController {
  constructor(private readonly coffeeService: CoffeeService) {}
  @Get()
  findAll() {
    return this.coffeeService.findAll();
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.coffeeService.findOne(id);
  }
  @Post()
  addOne(@Body() newCoffee: CreateCoffeeDto) {
    return this.coffeeService.addOne(newCoffee);
  }
  @Patch(':id')
  updateOne(@Param('id') id: string, @Body() updatedData: UpdateCoffeeDto) {
    return this.coffeeService.updateOne(id, updatedData);
  }
  @Delete(':id')
  deleteOne(@Param('id') id: string) {
    return this.coffeeService.deleteOne(id);
  }
}
