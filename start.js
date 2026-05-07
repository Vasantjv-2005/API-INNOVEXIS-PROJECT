const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

// Check if directories exist
const backendDir = path.join(__dirname, 'API-BACKEND');
const frontendDir = path.join(__dirname, 'API-FRONTEND');

if (!fs.existsSync(backendDir)) {
  log('❌ Backend directory not found!', 'red');
  process.exit(1);
}

if (!fs.existsSync(frontendDir)) {
  log('❌ Frontend directory not found!', 'red');
  process.exit(1);
}

log('🚀 Starting MeterFlow Application...', 'cyan');
log('=====================================', 'bright');

// Start Backend
log('📦 Starting Backend Server...', 'yellow');
const backend = spawn('npm', ['run', 'dev'], {
  cwd: backendDir,
  stdio: 'pipe',
  shell: true
});

backend.stdout.on('data', (data) => {
  console.log(`${colors.green}[BACKEND]${colors.reset} ${data.toString().trim()}`);
});

backend.stderr.on('data', (data) => {
  console.log(`${colors.red}[BACKEND ERROR]${colors.reset} ${data.toString().trim()}`);
});

backend.on('error', (error) => {
  log(`❌ Backend failed to start: ${error.message}`, 'red');
  process.exit(1);
});

// Wait a bit before starting frontend
setTimeout(() => {
  log('🎨 Starting Frontend Server...', 'yellow');
  const frontend = spawn('npm', ['run', 'dev'], {
    cwd: frontendDir,
    stdio: 'pipe',
    shell: true
  });

  frontend.stdout.on('data', (data) => {
    console.log(`${colors.blue}[FRONTEND]${colors.reset} ${data.toString().trim()}`);
  });

  frontend.stderr.on('data', (data) => {
    console.log(`${colors.red}[FRONTEND ERROR]${colors.reset} ${data.toString().trim()}`);
  });

  frontend.on('error', (error) => {
    log(`❌ Frontend failed to start: ${error.message}`, 'red');
    process.exit(1);
  });

  frontend.on('close', (code) => {
    if (code !== 0) {
      log(`❌ Frontend exited with code ${code}`, 'red');
    }
  });

}, 3000); // Wait 3 seconds for backend to start

backend.on('close', (code) => {
  if (code !== 0) {
    log(`❌ Backend exited with code ${code}`, 'red');
  }
});

// Handle process termination
process.on('SIGINT', () => {
  log('\n🛑 Shutting down servers...', 'yellow');
  backend.kill('SIGINT');
  process.exit(0);
});

setTimeout(() => {
  log('=====================================', 'bright');
  log('✅ Servers should be running!', 'green');
  log('🌐 Frontend: http://localhost:3000', 'cyan');
  log('🔧 Backend:  http://localhost:5000', 'cyan');
  log('=====================================', 'bright');
}, 5000);
