import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { createClient, handleError } from '../lib/api.js';

const push = new Command('push');

push
  .description('Manage push');

push
  .command('delete')
  .description('Delete a registered device's update token')
  .option('--channel <value>', 'Filter to restrict to subscriptions associated with that channel.')
  .option('--device-id <value>', 'Must be set when clientId is empty, cannot be used with clientId.')
  .option('--client-id <value>', 'Must be set when deviceId is empty, cannot be used with deviceId.')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    const spinner = ora('Delete a registered device's update token...').start();
    try {
      const client = createClient();
      const queryParams = {};
        if (options.channel) queryParams.channel = options.channel;
        if (options.deviceId) queryParams.deviceId = options.deviceId;
        if (options.clientId) queryParams.clientId = options.clientId;

      const response = await client.delete(`/push/channelSubscriptions`);
      const result = { success: true, status: response.status, data: response.data };

      spinner.succeed('Success');

      if (result.success) {
        if (options.json) {
          console.log(JSON.stringify(result.data, null, 2));
        } else {
          console.log(chalk.green('✓ Deleted successfully'));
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

push
  .command('get')
  .description('List channel subscriptions')
  .option('--channel <value>', 'Filter to restrict to subscriptions associated with that channel.')
  .option('--device-id <value>', 'Optional filter to restrict to devices associated with that deviceId. Cannot be used with clientId.')
  .option('--client-id <value>', 'Optional filter to restrict to devices associated with that clientId. Cannot be used with deviceId.')
  .option('--limit <value>', 'The maximum number of records to return.')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    const spinner = ora('List channel subscriptions...').start();
    try {
      const client = createClient();
      const queryParams = {};
        if (options.channel) queryParams.channel = options.channel;
        if (options.deviceId) queryParams.deviceId = options.deviceId;
        if (options.clientId) queryParams.clientId = options.clientId;
        if (options.limit) queryParams.limit = options.limit;

      const response = await client.get(`/push/channelSubscriptions`, { params: queryParams });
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

push
  .command('create')
  .description('Subscribe a device to a channel')
  .option('--data <json>', 'Request data as JSON string')
  .option('--file <path>', 'Request data from JSON file')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    const spinner = ora('Subscribe a device to a channel...').start();
    try {
      const client = createClient();
      let requestData = null;
      if (options.file) {
        const fileContent = readFileSync(options.file, 'utf8');
        requestData = JSON.parse(fileContent);
      } else if (options.data) {
        requestData = JSON.parse(options.data);
      }

      const response = await client.post(`/push/channelSubscriptions`, requestData);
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

push
  .command('get')
  .description('List all channels with at least one subscribed device')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    const spinner = ora('List all channels with at least one subscribed device...').start();
    try {
      const client = createClient();
      const response = await client.get(`/push/channels`);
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

push
  .command('delete')
  .description('Unregister matching devices for push notifications')
  .option('--device-id <value>', 'Optional filter to restrict to devices associated with that deviceId. Cannot be used with clientId.')
  .option('--client-id <value>', 'Optional filter to restrict to devices associated with that clientId. Cannot be used with deviceId.')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    const spinner = ora('Unregister matching devices for push notifications...').start();
    try {
      const client = createClient();
      const queryParams = {};
        if (options.deviceId) queryParams.deviceId = options.deviceId;
        if (options.clientId) queryParams.clientId = options.clientId;

      const response = await client.delete(`/push/deviceRegistrations`);
      const result = { success: true, status: response.status, data: response.data };

      spinner.succeed('Success');

      if (result.success) {
        if (options.json) {
          console.log(JSON.stringify(result.data, null, 2));
        } else {
          console.log(chalk.green('✓ Deleted successfully'));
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

push
  .command('get')
  .description('List devices registered for receiving push notifications')
  .option('--device-id <value>', 'Optional filter to restrict to devices associated with that deviceId.')
  .option('--client-id <value>', 'Optional filter to restrict to devices associated with that clientId.')
  .option('--limit <value>', 'The maximum number of records to return.')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    const spinner = ora('List devices registered for receiving push notifications...').start();
    try {
      const client = createClient();
      const queryParams = {};
        if (options.deviceId) queryParams.deviceId = options.deviceId;
        if (options.clientId) queryParams.clientId = options.clientId;
        if (options.limit) queryParams.limit = options.limit;

      const response = await client.get(`/push/deviceRegistrations`, { params: queryParams });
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

push
  .command('create')
  .description('Register a device for receiving push notifications')
  .option('--data <json>', 'Request data as JSON string')
  .option('--file <path>', 'Request data from JSON file')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    const spinner = ora('Register a device for receiving push notifications...').start();
    try {
      const client = createClient();
      let requestData = null;
      if (options.file) {
        const fileContent = readFileSync(options.file, 'utf8');
        requestData = JSON.parse(fileContent);
      } else if (options.data) {
        requestData = JSON.parse(options.data);
      }

      const response = await client.post(`/push/deviceRegistrations`, requestData);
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

push
  .command('delete <device-id>')
  .description('Unregister a single device for push notifications')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (deviceId, options) => {
    const spinner = ora('Unregister a single device for push notifications...').start();
    try {
      const client = createClient();
      const response = await client.delete(`/push/deviceRegistrations/${deviceId}`);
      const result = { success: true, status: response.status, data: response.data };

      spinner.succeed('Success');

      if (result.success) {
        if (options.json) {
          console.log(JSON.stringify(result.data, null, 2));
        } else {
          console.log(chalk.green('✓ Deleted successfully'));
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

push
  .command('get <device-id>')
  .description('Get a device registration')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (deviceId, options) => {
    const spinner = ora('Get a device registration...').start();
    try {
      const client = createClient();
      const response = await client.get(`/push/deviceRegistrations/${deviceId}`);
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

push
  .command('update <device-id>')
  .description('Update a device registration')
  .option('--data <json>', 'Request data as JSON string')
  .option('--file <path>', 'Request data from JSON file')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (deviceId, options) => {
    const spinner = ora('Update a device registration...').start();
    try {
      const client = createClient();
      let requestData = null;
      if (options.file) {
        const fileContent = readFileSync(options.file, 'utf8');
        requestData = JSON.parse(fileContent);
      } else if (options.data) {
        requestData = JSON.parse(options.data);
      }

      const response = await client.patch(`/push/deviceRegistrations/${deviceId}`, requestData);
      const result = { success: true, status: response.status, data: response.data };

      spinner.succeed('Success');

      if (result.success) {
        if (options.json) {
          console.log(JSON.stringify(result.data, null, 2));
        } else {
          // Update/other output
          console.log(chalk.green('✓ Operation completed successfully'));
          if (options.verbose) {
            console.log(JSON.stringify(result.data, null, 2));
          }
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

push
  .command('update <device-id>')
  .description('Update a device registration')
  .option('--data <json>', 'Request data as JSON string')
  .option('--file <path>', 'Request data from JSON file')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (deviceId, options) => {
    const spinner = ora('Update a device registration...').start();
    try {
      const client = createClient();
      let requestData = null;
      if (options.file) {
        const fileContent = readFileSync(options.file, 'utf8');
        requestData = JSON.parse(fileContent);
      } else if (options.data) {
        requestData = JSON.parse(options.data);
      }

      const response = await client.put(`/push/deviceRegistrations/${deviceId}`, requestData);
      const result = { success: true, status: response.status, data: response.data };

      spinner.succeed('Success');

      if (result.success) {
        if (options.json) {
          console.log(JSON.stringify(result.data, null, 2));
        } else {
          // Update/other output
          console.log(chalk.green('✓ Operation completed successfully'));
          if (options.verbose) {
            console.log(JSON.stringify(result.data, null, 2));
          }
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

push
  .command('update <device-id>')
  .description('Reset a registered device's update token')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (deviceId, options) => {
    const spinner = ora('Reset a registered device's update token...').start();
    try {
      const client = createClient();
      const response = await client.get(`/push/deviceRegistrations/${deviceId}/resetUpdateToken`);
      const result = { success: true, status: response.status, data: response.data };

      spinner.succeed('Success');

      if (result.success) {
        if (options.json) {
          console.log(JSON.stringify(result.data, null, 2));
        } else {
          // Update/other output
          console.log(chalk.green('✓ Operation completed successfully'));
          if (options.verbose) {
            console.log(JSON.stringify(result.data, null, 2));
          }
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

push
  .command('create')
  .description('Publish a push notification to device(s)')
  .option('--data <json>', 'Request data as JSON string')
  .option('--file <path>', 'Request data from JSON file')
  .option('--json', 'Output as JSON')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    const spinner = ora('Publish a push notification to device(s)...').start();
    try {
      const client = createClient();
      let requestData = null;
      if (options.file) {
        const fileContent = readFileSync(options.file, 'utf8');
        requestData = JSON.parse(fileContent);
      } else if (options.data) {
        requestData = JSON.parse(options.data);
      }

      const response = await client.post(`/push/publish`, requestData);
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

export default push;
