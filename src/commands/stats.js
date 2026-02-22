import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { createClient, handleError } from '../lib/api.js';

const stats = new Command('stats');

stats
  .description('Manage stats');

stats
  .command('get')
  .description('Retrieve usage statistics for an application')
  .option('--unit <value>', 'Specifies the unit of aggregation in the returned results.')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    const spinner = ora('Retrieve usage statistics for an application...').start();
    try {
      const client = createClient();
      const queryParams = {};
        if (options.unit) queryParams.unit = options.unit;

      const response = await client.get(`/stats`, { params: queryParams });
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

stats
  .command('get')
  .description('Get the service time')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    const spinner = ora('Get the service time...').start();
    try {
      const client = createClient();
      const response = await client.get(`/time`);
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

export default stats;
