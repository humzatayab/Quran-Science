import http from 'http';
import { spawn } from 'child_process';

const server = spawn('node', ['node_modules/vite/bin/vite.js', 'preview', '--port', '4173', '--host', '127.0.0.1'], {
  stdio: 'pipe',
});

server.stdout.on('data', (d) => process.stdout.write(d.toString()));
server.stderr.on('data', (d) => process.stderr.write(d.toString()));

setTimeout(() => {
  const req = http.get('http://127.0.0.1:4173/', (res) => {
    let body = '';
    res.on('data', (chunk) => { body += chunk; });
    res.on('end', () => {
      console.log('HTTP Status Code:', res.statusCode);
      console.log('HTML Length:', body.length);
      console.log('Includes Quran & Science:', body.includes('Quran &amp; Science'));
      server.kill();
      process.exit(0);
    });
  });
  req.on('error', (err) => {
    console.error('Fetch error:', err.code, err.message);
    server.kill();
    process.exit(1);
  });
}, 2500);
