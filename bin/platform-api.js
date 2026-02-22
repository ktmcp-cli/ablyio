#!/usr/bin/env node

import { Command } from 'commander';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import chalk from 'chalk';

import config from '../src/commands/config.js';
import status from '../src/commands/status.js';
import history from '../src/commands/history.js';
import publishing from '../src/commands/publishing.js';
import authentication from '../src/commands/authentication.js';
import push from '../src/commands/push.js';
import stats from '../src/commands/stats.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const packageJson = JSON.parse(
  readFileSync(join(__dirname, '../package.json'), 'utf-8')
);

const program = new Command();

program
  .name('platform-api')
  .description(chalk.cyan('The [REST API specification](https://www.ably.io/documentation/rest-api) for Ably.'))
  .version(packageJson.version, '-v, --version', 'Output the current version')
  .addHelpText('after', `
${chalk.bold('Examples:')}
  $ platform-api config set apiKey YOUR_KEY
  $ platform-api status list
  $ platform-api status list --json

${chalk.bold('Environment Variables:')}
  API_KEY              API authentication key
  API_BASE_URL         API base URL
  API_TIMEOUT          Request timeout in ms (default: 30000)

${chalk.bold('Documentation:')}
  GitHub:   ${chalk.blue('https://github.com/ktmcp-cli/platform-api')}
`);

program.addCommand(config);
program.addCommand(status);
program.addCommand(history);
program.addCommand(publishing);
program.addCommand(authentication);
program.addCommand(push);
program.addCommand(stats);

process.on('unhandledRejection', (error) => {
  console.error(chalk.red('Unhandled error:'), error);
  process.exit(1);
});

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
