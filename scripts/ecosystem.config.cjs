// PM2 configuration for rpg.svenvowe.de. Deployed by the deploy script.
// Only errors are logged. Output goes to /dev/null.
const logs = '/home/deployer/deployments/logs';

module.exports = {
  apps: [
    {
      name: 'rpg.svenvowe.de',
      cwd: '/home/deployer/deployments/rpg.svenvowe.de',
      script: 'index.js',
      interpreter: '/home/deployer/.local/share/fnm/aliases/default/bin/node',
      // --no-warnings keeps Node deprecation messages out of the error log.
      node_args: '--no-warnings',
      exec_mode: 'fork',
      instances: 1,
      watch: false,
      autorestart: true,
      min_uptime: '10s',
      max_restarts: 10,
      restart_delay: 2000,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
      merge_logs: true,
      out_file: '/dev/null',
      error_file: `${logs}/rpg.svenvowe.de.error.log`,
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
    },
  ],
};
