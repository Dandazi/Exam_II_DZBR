import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Habilitar CORS
  app.enableCors();
  
  // Validación global
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle('Exam II DZBR - Photo Gallery API')
    .setDescription('API para gestión de usuarios con roles (USER, DEVELOPER, ADMIN)')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('auth', 'Autenticación de usuarios')
    .addTag('users', 'Gestión de usuarios')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') || 3000;
  
  await app.listen(port);
  
  console.log('\x1b[36m%s\x1b[0m', '═══════════════════════════════════════════════');
  console.log('\x1b[32m%s\x1b[0m', '✓ Servidor iniciado correctamente');
  console.log('\x1b[36m%s\x1b[0m', `📡 API: http://localhost:${port}`);
  console.log('\x1b[36m%s\x1b[0m', `📚 Swagger: http://localhost:${port}/api/docs`);
  console.log('\x1b[36m%s\x1b[0m', '═══════════════════════════════════════════════');
}
bootstrap();