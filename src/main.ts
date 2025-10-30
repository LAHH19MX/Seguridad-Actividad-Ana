import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CONFIGURACIÓN CORS MÁS ROBUSTA
  app.enableCors({
    origin: [
      'https://seguridad-actividad-ana-frontend-8my3bqi43.vercel.app',
      'https://seguridad-actividad-ana-frontend.vercel.app',
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS', 'HEAD'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-Requested-With',
      'Accept',
      'Origin',
      'Access-Control-Allow-Origin',
      'Access-Control-Allow-Headers',
      'Access-Control-Request-Method',
      'Access-Control-Request-Headers',
    ],
    exposedHeaders: [
      'Authorization',
      'Access-Control-Allow-Origin',
      'Access-Control-Allow-Credentials',
    ],
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });

  // Middleware adicional para manejar OPTIONS explícitamente
  app.use((req, res, next) => {
    if (req.method === 'OPTIONS') {
      res.header('Access-Control-Allow-Origin', req.headers.origin);
      res.header(
        'Access-Control-Allow-Methods',
        'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      );
      res.header(
        'Access-Control-Allow-Headers',
        'Content-Type, Authorization, X-Requested-With, Accept, Origin',
      );
      res.header('Access-Control-Allow-Credentials', 'true');
      res.status(204).send();
    } else {
      next();
    }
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

  const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
  const host = '0.0.0.0';

  await app.listen(port, host);
  console.log(`🚀 API escuchando en http://${host}:${port}`);
  console.log(`🔧 PORT variable: ${process.env.PORT}`);
  console.log('🔧 CORS configurado para:', [
    'https://seguridad-actividad-ana-frontend-8my3bqi43.vercel.app',
    'https://seguridad-actividad-ana-frontend.vercel.app',
  ]);
}
bootstrap();
