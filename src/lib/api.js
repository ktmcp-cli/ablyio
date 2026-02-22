import axios from 'axios';
import { loadConfig } from './config.js';

/**
 * Create axios instance with configuration
 */
function createClient(options = {}) {
  const config = loadConfig();
  const baseURL = options.baseUrl || config.baseUrl || 'https://rest.ably.io';

  const instance = axios.create({
    baseURL,
    timeout: options.timeout || config.timeout || 30000,
    headers: {
      'User-Agent': '@ktmcp-cli/platform-api/1.0.0',
      'Content-Type': 'application/json'
    }
  });

  // Add authentication
  instance.interceptors.request.use((config) => {
        const username = loadConfig().username || process.env.API_USERNAME;
    const password = loadConfig().password || process.env.API_PASSWORD;
    if (username && password) {
      const credentials = Buffer.from(`${username}:${password}`).toString('base64');
      config.headers['Authorization'] = `Basic ${credentials}`;
    }
    return config;
  });

  return instance;
}

/**
 * Handle API errors consistently
 */
function handleError(error) {
  if (error.response) {
    return {
      success: false,
      status: error.response.status,
      statusText: error.response.statusText,
      message: error.response.data?.message ||
               error.response.data?.error ||
               'API request failed',
      data: error.response.data
    };
  } else if (error.request) {
    return {
      success: false,
      status: 0,
      message: 'No response from server',
      error: error.message
    };
  } else {
    return {
      success: false,
      status: 0,
      message: error.message
    };
  }
}

export { createClient, handleError };
