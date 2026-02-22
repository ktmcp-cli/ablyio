import { Command } from 'commander';
import chalk from 'chalk';
import { loadConfig, setConfig, getConfig, saveConfig } from '../lib/config.js';

const config = new Command('config');

config.description('Manage CLI configuration');

config
  .command('set <key> <value>')
  .description('Set a configuration value')
  .action((key, value) => {
    if (setConfig(key, value)) {
      console.log(chalk.green(`✓ Set ${key} = ${value}`));
    } else {
      console.error(chalk.red('Failed to save configuration'));
      process.exit(1);
    }
  });

config
  .command('get <key>')
  .description('Get a configuration value')
  .action((key) => {
    const value = getConfig(key);
    if (value !== undefined) {
      console.log(chalk.cyan(`${key} = ${value}`));
    } else {
      console.log(chalk.yellow(`${key} is not set`));
    }
  });

config
  .command('list')
  .description('List all configuration values')
  .action(() => {
    const all = loadConfig();
    console.log(chalk.cyan('Current configuration:'));
    console.log(JSON.stringify(all, null, 2));
  });

export default config;
