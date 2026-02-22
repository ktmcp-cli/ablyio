import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { createClient, handleError } from '../lib/api.js';

const history = new Command('history');

history
  .description('Manage history');

history
  .command('get <channel-id>')
  .description('Get message history for a channel')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (channelId, options) => {
    const spinner = ora('Get message history for a channel...').start();
    try {
      const client = createClient();
      const response = await client.get(`/channels/${channelId}/messages`);
      const result = { success: true, status: response.status, data: response.data };

      spinner.succeed('Success');

      if (result.success) {
        if (options.json) {
          console.log(JSON.stringify(result.data, null, 2));
        } else {
          // Detail output
          const item = result.data;
          console.log(chalk.bold('Details:'));
          console.log(chalk.gray('─'.repeat(60)));
          Object.entries(item).slice(0, 10).forEach(([key, value]) => {
            console.log(chalk.cyan(key + ':'), String(value).slice(0, 100));
          });
        }
        process.exit(0);
      } else {
        spinner.fail(`Failed (${result.status})`);
        console.error(chalk.red(result.message));
        if (options.verbose && result.data) {
          console.error(chalk.yellow('\nResponse data:'));
          console.error(JSON.stringify(result.data, null, 2));
        }
        process.exit(1);
      }
    } catch (error) {
      spinner.fail('Error occurred');
      console.error(chalk.red('Error:'), error.message);
      if (options.verbose) {
        console.error(error.stack);
      }
      process.exit(1);
    }
  });

history
  .command('get <channel-id>')
  .description('Get presence history of a channel')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (channelId, options) => {
    const spinner = ora('Get presence history of a channel...').start();
    try {
      const client = createClient();
      const response = await client.get(`/channels/${channelId}/presence/history`);
      const result = { success: true, status: response.status, data: response.data };

      spinner.succeed('Success');

      if (result.success) {
        if (options.json) {
          console.log(JSON.stringify(result.data, null, 2));
        } else {
          // Detail output
          const item = result.data;
          console.log(chalk.bold('Details:'));
          console.log(chalk.gray('─'.repeat(60)));
          Object.entries(item).slice(0, 10).forEach(([key, value]) => {
            console.log(chalk.cyan(key + ':'), String(value).slice(0, 100));
          });
        }
        process.exit(0);
      } else {
        spinner.fail(`Failed (${result.status})`);
        console.error(chalk.red(result.message));
        if (options.verbose && result.data) {
          console.error(chalk.yellow('\nResponse data:'));
          console.error(JSON.stringify(result.data, null, 2));
        }
        process.exit(1);
      }
    } catch (error) {
      spinner.fail('Error occurred');
      console.error(chalk.red('Error:'), error.message);
      if (options.verbose) {
        console.error(error.stack);
      }
      process.exit(1);
    }
  });

export default history;
