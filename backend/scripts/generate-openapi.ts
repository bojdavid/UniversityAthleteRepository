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
      'The unified REST API for Varsity Athlete Repository management, supporting Athletes, Coaches, Captains, and Sports Administrators.\n\n' +
      '### Authentication\n' +
      'Endpoints marked with a lock icon require a valid JWT Bearer token in the `Authorization: Bearer <token>` header.\n\n' +
      '### Roles & Permissions\n' +
      '- `sports_admin`: Full system oversight, tournament/sport cataloging, coach approval, and user management.\n' +
      '- `coach`: Team roster oversight, tournament criteria creation, direct event/medal logging, clearance forms, and submission reviews.\n' +
      '- `captain`: Sport co-pilot with permission to assist in criteria creation, athlete approvals, and pending reviews for their assigned sport.\n' +
      '- `athlete`: Personal athletic dossier, competition participation records, achievement medal logging, and dynamic form answering.\n'
    )
    .setVersion('1.0.0')
    .addTag('Authentication', 'Session tokens, user sign in, multi-role registration, and password recovery workflows.')
    .addTag('Athletes', 'Student-athlete dossiers, public registry search, sporting divisions, and academic verifications.')
    .addTag('Coaches', 'Coach profiles, varsity sports assignments, history, and team captain nominations.')
    .addTag('Competitions', 'Competition participation records, coach-managed tournament criteria catalog, types (NUGA, FISU, WAUG, etc.), and multi-dimensional performance tracking.')
    .addTag('Achievements', 'Student-athlete medals, awards, honors, and coach verification queues.')
    .addTag('Registration Forms', 'Custom clearance form builder, audience targeting, athlete responses, and CSV exports.')
    .addTag('Sports', 'Varsity sports catalog, competition levels, and competition categories.')
    .addTag('Faculties', 'University faculties and academic divisions.')
    .addTag('Departments', 'Academic department directory.')
    .addTag('Documents', 'Medical clearance, academic transcripts, and document verification.')
    .addTag('Users', 'User accounts, profile photos, and account activation/suspension.')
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
