import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'yaml';

async function generateOpenAPI() {
  console.log('🚀 Bootstrapping NestJS application context for OpenAPI extraction...');
  const app = await NestFactory.create(AppModule, { logger: false });

  const config = new DocumentBuilder()
    .setTitle('University of Ibadan — Athlete Repository API')
    .setDescription(
      'The API for Athlete Repository management, supporting Athletes, Coaches, and Sports Administrators.\n\n' +
      '### Authentication\n' +
      'Endpoints marked with a lock icon require a valid JWT Bearer token in the `Authorization: Bearer <token>` header.\n\n' +
      '### Roles & Permissions\n' +
      '- `sports_admin`: Full system oversight, coach verification, user management, and sports cataloging.\n' +
      '- `coach`: Team roster management, dynamic form creation, submissions review, and CSV export.\n' +
      '- `athlete`: Personal profile, clearance form completion, and varsity team directory.\n'
    )
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter your JWT token to access protected endpoints',
      },
      'bearer',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  const outputPath = path.join(__dirname, '..');

  // Write JSON
  const jsonPath = path.join(outputPath, 'openapi.json');
  fs.writeFileSync(jsonPath, JSON.stringify(document, null, 2), 'utf8');
  console.log(`✓ OpenAPI JSON generated at ${jsonPath}`);

  // Write YAML
  const yamlPath = path.join(outputPath, 'openapi.yaml');
  fs.writeFileSync(yamlPath, yaml.stringify(document), 'utf8');
  console.log(`✓ OpenAPI YAML generated at ${yamlPath}`);

  await app.close();
  console.log('🎉 OpenAPI specifications generated successfully.');
  process.exit(0);
}

generateOpenAPI().catch((err) => {
  console.error('❌ Error generating OpenAPI specs:', err);
  process.exit(1);
});

