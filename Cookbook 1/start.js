const { spawn } = require('child_process');
const path = require('path');

const GREEN  = '\x1b[32m';
const BLUE   = '\x1b[34m';
const YELLOW = '\x1b[33m';
const RESET  = '\x1b[0m';
const BOLD   = '\x1b[1m';

function log(prefix, color, msg) {
  console.log(`${color}${BOLD}[${prefix}]${RESET} ${msg}`);
}

function run(command, args, cwd) {
  return spawn(command, args, {
    cwd,
    stdio: ['inherit', 'pipe', 'pipe'],
    shell: true,
  });
}

async function main() {
  console.log(`\n${BOLD}🍽️  CookBook — Starting everything...${RESET}\n`);

  const backendDir  = path.join(__dirname, 'backend');
  const frontendDir = path.join(__dirname, 'frontend');

  log('BACKEND', GREEN, 'Starting server on port 5000...');
  const backend = run('node', ['server.js'], backendDir);

  backend.stdout.on('data', d => {
    const msg = d.toString().trim();
    if (msg) log('BACKEND', GREEN, msg);

    if (msg.includes('Server running')) {
      setTimeout(() => {
        log('SEED', YELLOW, 'Inserting 166 recipes from your dataset...');
        const seed = run('node', ['seed.js'], backendDir);

        seed.stdout.on('data', d => {
          const m = d.toString().trim();
          if (m) log('SEED', YELLOW, m);
        });

        seed.on('close', () => {
          log('FRONTEND', BLUE, 'Starting Vite on port 5173...');
          const frontend = run('npm', ['run', 'dev'], frontendDir);

          frontend.stdout.on('data', d => {
            const m = d.toString().trim();
            if (m) log('FRONTEND', BLUE, m);
            if (m.includes('5173') || m.includes('Local')) {
              console.log(`\n\x1b[1m\x1b[32m✅ Everything is running!\x1b[0m`);
              console.log(`\x1b[1m   Open: http://localhost:5173\x1b[0m\n`);
            }
          });

          frontend.stderr.on('data', d => {
            const m = d.toString().trim();
            if (m && !m.includes('warn')) log('FRONTEND', BLUE, m);
          });

          frontend.on('close', () => process.exit());
        });
      }, 800);
    }
  });

  backend.stderr.on('data', d => {
    const m = d.toString().trim();
    if (m && !m.includes('DeprecationWarning')) log('BACKEND', GREEN, m);
  });

  backend.on('close', code => { log('BACKEND', GREEN, 'exited ' + code); process.exit(); });
  process.on('SIGINT', () => { console.log('\nShutting down...'); backend.kill(); process.exit(); });
}

main();