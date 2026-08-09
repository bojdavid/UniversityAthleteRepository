const { Client } = require('pg');
const client = new Client({
  user: 'postgres',
  password: 'BOJ##2002david',
  host: 'localhost',
  port: 5432,
  database: 'athlete_repository',
});

async function run() {
  await client.connect();
  const res = await client.query("SELECT u.id, u.email, u.profile_image_url FROM users u WHERE u.profile_image_url IS NOT NULL");
  console.log(res.rows);
  await client.end();
}
run();
