import * as fs from 'fs';
import * as path from 'path';
import * as Converter from 'openapi-to-postmanv2';

async function generatePostman() {
  const openapiPath = path.join(__dirname, '..', 'openapi.json');
  const openapiData = fs.readFileSync(openapiPath, 'utf8');

  Converter.convert(
    { type: 'string', data: openapiData },
    { 
        folderStrategy: 'Tags',
        includeAuthInfoInExample: false,
    },
    (err: any, conversionResult: any) => {
      if (err) {
        console.error('Error during conversion:', err);
        process.exit(1);
      }

      if (!conversionResult.result) {
        console.error('Could not convert', conversionResult.reason);
        process.exit(1);
      }

      const collection = conversionResult.output[0].data;

      // 1. Replace all URLs with {{baseUrl}}
      replaceUrlsWithBaseUrl(collection.item);

      // 2. Add Login Automation Script (Test Script to save Token)
      addLoginScript(collection.item);

      // Save the collection
      const collectionPath = path.join(__dirname, '..', 'postman_collection.json');
      fs.writeFileSync(collectionPath, JSON.stringify(collection, null, 2));
      console.log(`Postman collection generated at ${collectionPath}`);

      // 3. Generate Environment
      generateEnvironment();
      
      process.exit(0);
    }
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
                // Remove protocol so it just uses {{baseUrl}}
                delete item.request.url.protocol;
                if (item.request.url.raw) {
                   item.request.url.raw = item.request.url.raw.replace(/^https?:\/\/[^\/]+/, '{{baseUrl}}');
                }
            }
            
            // Set Bearer Token variable
            if (item.request.auth && item.request.auth.type === 'bearer') {
                if (item.request.auth.bearer && item.request.auth.bearer.length > 0) {
                    item.request.auth.bearer[0].value = '{{jwtToken}}';
                } else {
                    item.request.auth.bearer = [
                        {
                            key: "token",
                            value: "{{jwtToken}}",
                            type: "string"
                        }
                    ];
                }
            }
        }
    }
}

function addLoginScript(items: any[]) {
    if (!items) return;
    for (const item of items) {
        if (item.item) {
            addLoginScript(item.item);
        } else if (item.request) {
            // Check if it's the login endpoint
            // Usually path is something like ['auth', 'login']
            const pathArray = item.request.url?.path || [];
            const pathString = pathArray.join('/');
            
            if (pathString.endsWith('auth/login') && item.request.method === 'POST') {
                // Add test script to extract token and save to environment
                item.event = item.event || [];
                item.event.push({
                    listen: 'test',
                    script: {
                        type: 'text/javascript',
                        exec: [
                            "var jsonData = pm.response.json();",
                            "if (jsonData && jsonData.accessToken) {",
                            "    pm.environment.set('jwtToken', jsonData.accessToken);",
                            "}"
                        ]
                    }
                });
            }
        }
    }
}

function generateEnvironment() {
    const env = {
        id: "env-uuid-placeholder",
        name: "Athlete Repository Env",
        values: [
            {
                key: "baseUrl",
                value: "http://localhost:3000",
                type: "default",
                enabled: true
            },
            {
                key: "jwtToken",
                value: "",
                type: "default",
                enabled: true
            }
        ],
        _postman_variable_scope: "environment"
    };

    const envPath = path.join(__dirname, '..', 'postman_environment.json');
    fs.writeFileSync(envPath, JSON.stringify(env, null, 2));
    console.log(`Postman environment generated at ${envPath}`);
}

generatePostman().catch(err => {
    console.error(err);
    process.exit(1);
});
