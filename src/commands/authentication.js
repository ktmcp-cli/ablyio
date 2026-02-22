import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { createClient, handleError } from '../lib/api.js';

const authentication = new Command('authentication');

authentication
  .description('Manage authentication');

authentication
  .command('create <key-name>')
  .description('Request an access token')
  .option('--data <json>', 'Request data as JSON string')
  .option('--file <path>', 'Request data from JSON file')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (keyName, options) => {
    const spinner = ora('Request an access token...').start();
    try {
      const client = createClient();
      let requestData = null;
      if (options.file) {
        const fileContent = readFileSync(options.file, 'utf8');
        requestData = JSON.parse(fileContent);
      } else if (options.data) {
        requestData = JSON.parse(options.data);
      }

      const response = await client.post(`/keys/${keyName}/requestToken`, requestData);
      const result = { success: true, status: response.status, data: response.data };

      spinner.succeed('Success');

      if (result.success) {
        if (options.json) {
          console.log(JSON.stringify(result.data, null, 2));
        } else {
          // Create output
          const item = result.data;
          console.log(chalk.green('✓ Created successfully!'));
          if (item.id) console.log('ID:', chalk.cyan(item.id));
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

export default authentication;
