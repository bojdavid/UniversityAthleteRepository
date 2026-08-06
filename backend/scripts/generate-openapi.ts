import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'yaml';

async function generateOpenAPI() {
  const app = await NestFactory.create(AppModule, { logger: false });

  const config = new DocumentBuilder()
    .setTitle('Athlete Repository API')
    .setDescription('The API documentation for the Athlete Repository system.')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  const outputPath = path.join(__dirname, '..');
  
  // Write JSON
  fs.writeFileSync(
    path.join(outputPath, 'openapi.json'),
    JSON.stringify(document, null, 2),
    'utf8'
  );

  // Write YAML
  fs.writeFileSync(
    path.join(outputPath, 'openapi.yaml'),
    yaml.stringify(document),
    'utf8'
  );

  console.log('OpenAPI specifications generated successfully.');
  await app.close();
  process.exit(0);
}

generateOpenAPI().catch(err => {
  console.error('Error generating OpenAPI specs:', err);
  process.exit(1);
});
