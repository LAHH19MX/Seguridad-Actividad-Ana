import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuración CORS explícita
  app.enableCors({
    origin: [
      'https://seguridad-actividad-ana-frontend-8my3bqi43.vercel.app',
      'https://seguridad-actividad-ana-frontend.vercel.app',
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-Requested-With',
      'Accept',
      'Origin',
    ],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      validationError: { target: false },
      stopAtFirstError: true,
    }),
  );

  // SOLUCIÓN: Manejo seguro del PORT
  const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
  const host = '0.0.0.0';

  await app.listen(port, host);
  console.log(`🚀 API escuchando en http://${host}:${port}`);
  console.log(`🔧 PORT variable: ${process.env.PORT}`);
}
bootstrap();
