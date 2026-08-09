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
  const res = await client.query("SELECT u.id, u.email, u.profile_image_url FROM users u JOIN athlete_profiles a ON u.id = a.user_id WHERE a.id = 'b21121b0-0a31-4ae6-9c7b-37c6c7d0e2d6'");
  console.log(res.rows);
  await client.end();
}
run();
