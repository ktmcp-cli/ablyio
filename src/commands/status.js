import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { createClient, handleError } from '../lib/api.js';

const status = new Command('status');

status
  .description('Manage status');

status
  .command('get')
  .description('Enumerate all active channels of the application')
  .option('--limit <value>', 'limit parameter')
  .option('--prefix <value>', 'Optionally limits the query to only those channels whose name starts with the given prefix')
  .option('--by <value>', 'optionally specifies whether to return just channel names (by=id) or ChannelDetails (by=value)')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    const spinner = ora('Enumerate all active channels of the application...').start();
    try {
      const client = createClient();
      const queryParams = {};
        if (options.limit) queryParams.limit = options.limit;
        if (options.prefix) queryParams.prefix = options.prefix;
        if (options.by) queryParams.by = options.by;

      const response = await client.get(`/channels`, { params: queryParams });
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

status
  .command('get <channel-id>')
  .description('Get metadata of a channel')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (channelId, options) => {
    const spinner = ora('Get metadata of a channel...').start();
    try {
      const client = createClient();
      const response = await client.get(`/channels/${channelId}`);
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

status
  .command('get <channel-id>')
  .description('Get presence of a channel')
  .option('--client-id <value>', 'clientId parameter')
  .option('--connection-id <value>', 'connectionId parameter')
  .option('--limit <value>', 'limit parameter')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (channelId, options) => {
    const spinner = ora('Get presence of a channel...').start();
    try {
      const client = createClient();
      const queryParams = {};
        if (options.clientId) queryParams.clientId = options.clientId;
        if (options.connectionId) queryParams.connectionId = options.connectionId;
        if (options.limit) queryParams.limit = options.limit;

      const response = await client.get(`/channels/${channelId}/presence`, { params: queryParams });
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

export default status;
