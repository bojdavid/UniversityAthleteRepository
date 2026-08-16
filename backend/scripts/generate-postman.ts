import * as fs from 'fs';
import * as path from 'path';
import * as Converter from 'openapi-to-postmanv2';

async function generatePostman() {
  const openapiPath = path.join(__dirname, '..', 'openapi.json');
  if (!fs.existsSync(openapiPath)) {
    console.error(`❌ openapi.json not found at ${openapiPath}. Please run openapi:generate first.`);
    process.exit(1);
  }

  const openapiData = fs.readFileSync(openapiPath, 'utf8');

  Converter.convert(
    { type: 'string', data: openapiData },
    {
      folderStrategy: 'Tags',
      includeAuthInfoInExample: false,
      schemaFaker: true,
      requestParametersResolution: 'Example',
    },
    (err: any, conversionResult: any) => {
      if (err) {
        console.error('❌ Error during OpenAPI to Postman conversion:', err);
        process.exit(1);
      }

      if (!conversionResult.result) {
        console.error('❌ Could not convert OpenAPI spec:', conversionResult.reason);
        process.exit(1);
      }

      const collection = conversionResult.output[0].data;

      // 1. Set top-level metadata and Bearer authentication
      collection.info.name = 'University Athlete Repository API';
      collection.info.description =
        '### University of Ibadan — Athlete Repository API Documentation\n\n' +
        '**Elite Scholastic Athletics Management System**\n' +
        'RESTful API suite serving Varsity Athletes, Coaches, Captains, and Sports Administrators.\n\n' +
        '#### Authentication\n' +
        'Protected endpoints require a **Bearer JWT Token**. Use the `POST /auth/login` or `POST /auth/register/*` endpoints to authenticate. The collection includes automated test scripts that save the `jwtToken` environment variable upon successful login.\n\n' +
        '#### Default Credentials\n' +
        '- **Sports Admin**: `admin@university.edu.ng` / `Admin@1234`\n' +
        '- **Varsity Coach**: `coach@university.edu.ng` / `Coach@1234`\n' +
        '- **Student Athlete**: `athlete@university.edu.ng` / `Athlete@1234`\n\n' +
        '#### Environment Variables\n' +
        'Ensure you select the **Athlete Repository Environment** which contains `baseUrl` (`http://localhost:3000`), `jwtToken`, and demo entity IDs.';

      collection.auth = {
        type: 'bearer',
        bearer: [
          {
            key: 'token',
            value: '{{jwtToken}}',
            type: 'string',
          },
        ],
      };

      // 2. Replace all URLs with {{baseUrl}}
      replaceUrlsWithBaseUrl(collection.item);

      // 3. Add Login & Register Automation Script (Test Script to save Token)
      addAuthTokenAutomation(collection.item);

      // 4. Save the collection
      const collectionPath = path.join(__dirname, '..', 'postman_collection.json');
      fs.writeFileSync(collectionPath, JSON.stringify(collection, null, 2));
      console.log(`✓ Postman collection generated at ${collectionPath}`);

      // 5. Generate Environment
      generateEnvironment();

      console.log('🎉 Postman artifacts generated successfully.');
      process.exit(0);
    },
  );
}

function replaceUrlsWithBaseUrl(items: any[]) {
  if (!items) return;
  for (const item of items) {
    if (item.item) {
      // It's a folder
      replaceUrlsWithBaseUrl(item.item);
    } else if (item.request) {
      // It's a request
      if (item.request.url && item.request.url.host) {
        item.request.url.host = ['{{baseUrl}}'];
        delete item.request.url.protocol;
        if (item.request.url.raw) {
          item.request.url.raw = item.request.url.raw.replace(/^https?:\/\/[^\/]+/, '{{baseUrl}}');
        }
      }

      // Ensure Bearer Token inherits or uses {{jwtToken}}
      if (item.request.auth && item.request.auth.type === 'bearer') {
        if (item.request.auth.bearer && item.request.auth.bearer.length > 0) {
          item.request.auth.bearer[0].value = '{{jwtToken}}';
        } else {
          item.request.auth.bearer = [
            {
              key: 'token',
              value: '{{jwtToken}}',
              type: 'string',
            },
          ];
        }
      }
    }
  }
}

function addAuthTokenAutomation(items: any[]) {
  if (!items) return;
  for (const item of items) {
    if (item.item) {
      addAuthTokenAutomation(item.item);
    } else if (item.request) {
      const pathArray = item.request.url?.path || [];
      const pathString = pathArray.join('/');

      // Check if it's an authentication endpoint that returns a token
      const isAuthEndpoint =
        (pathString.endsWith('auth/login') ||
          pathString.endsWith('auth/register/athlete') ||
          pathString.endsWith('auth/register/coach') ||
          pathString.endsWith('auth/refresh')) &&
        item.request.method === 'POST';

      if (isAuthEndpoint) {
        item.event = item.event || [];
        item.event.push({
          listen: 'test',
          script: {
            type: 'text/javascript',
            exec: [
              'if (pm.response.code >= 200 && pm.response.code < 300) {',
              '    var jsonData = pm.response.json();',
              '    var token = jsonData.token || jsonData.accessToken || (jsonData.data && jsonData.data.token);',
              '    if (token) {',
              '        pm.environment.set("jwtToken", token);',
              '        console.log("Saved jwtToken into environment successfully!");',
              '    }',
              '}',
            ],
          },
        });
      }
    }
  }
}

function generateEnvironment() {
  const env = {
    id: 'ui-athletics-environment-v2',
    name: 'Athlete Repository Environment',
    values: [
      {
        key: 'baseUrl',
        value: 'http://localhost:3000',
        type: 'default',
        enabled: true,
      },
      {
        key: 'jwtToken',
        value: '',
        type: 'secret',
        enabled: true,
      },
      {
        key: 'adminEmail',
        value: 'admin@university.edu.ng',
        type: 'default',
        enabled: true,
      },
      {
        key: 'adminPassword',
        value: 'Admin@1234',
        type: 'secret',
        enabled: true,
      },
      {
        key: 'coachEmail',
        value: 'coach@university.edu.ng',
        type: 'default',
        enabled: true,
      },
      {
        key: 'coachPassword',
        value: 'Coach@1234',
        type: 'secret',
        enabled: true,
      },
      {
        key: 'athleteEmail',
        value: 'athlete@university.edu.ng',
        type: 'default',
        enabled: true,
      },
      {
        key: 'athletePassword',
        value: 'Athlete@1234',
        type: 'secret',
        enabled: true,
      },
      {
        key: 'id',
        value: 'sample-uuid-placeholder',
        type: 'default',
        enabled: true,
      },
      {
        key: 'sportId',
        value: 'sample-sport-uuid',
        type: 'default',
        enabled: true,
      },
      {
        key: 'athleteId',
        value: 'sample-athlete-uuid',
        type: 'default',
        enabled: true,
      },
      {
        key: 'athleteProfileId',
        value: 'sample-athlete-uuid',
        type: 'default',
        enabled: true,
      },
      {
        key: 'coachId',
        value: 'sample-coach-uuid',
        type: 'default',
        enabled: true,
      },
      {
        key: 'competitionId',
        value: 'sample-competition-uuid',
        type: 'default',
        enabled: true,
      },
      {
        key: 'competitionTypeId',
        value: 'sample-competition-type-uuid',
        type: 'default',
        enabled: true,
      },
      {
        key: 'criteriaId',
        value: 'sample-criteria-uuid',
        type: 'default',
        enabled: true,
      },
      {
        key: 'achievementId',
        value: 'sample-achievement-uuid',
        type: 'default',
        enabled: true,
      },
      {
        key: 'formId',
        value: 'sample-form-uuid',
        type: 'default',
        enabled: true,
      },
      {
        key: 'facultyId',
        value: 'sample-faculty-uuid',
        type: 'default',
        enabled: true,
      },
      {
        key: 'departmentId',
        value: 'sample-department-uuid',
        type: 'default',
        enabled: true,
      },
      {
        key: 'code',
        value: 'ATH',
        type: 'default',
        enabled: true,
      },
    ],
    _postman_variable_scope: 'environment',
  };

  const envPath = path.join(__dirname, '..', 'postman_environment.json');
  fs.writeFileSync(envPath, JSON.stringify(env, null, 2));
  console.log(`✓ Postman environment generated at ${envPath}`);
}

generatePostman().catch((err) => {
  console.error('❌ Error generating Postman collection:', err);
  process.exit(1);
});
