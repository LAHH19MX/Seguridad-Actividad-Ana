import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // AGREGAR ESTOS ENDPOINTS NUEVOS
  @Get('health')
  getHealth() {
    return {
      status: 'OK',
      timestamp: new Date().toISOString(),
      message: 'Server is running',
    };
  }

  @Get('ping')
  getPing() {
    return { pong: Date.now() };
  }
}
