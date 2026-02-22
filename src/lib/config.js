import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { homedir } from 'os';
import { join } from 'path';
import dotenv from 'dotenv';

dotenv.config();

const CONFIG_DIR = join(homedir(), '.platform-api');
const CONFIG_FILE = join(CONFIG_DIR, 'config.json');

const DEFAULT_CONFIG = {
  baseUrl: process.env.API_BASE_URL || 'https://rest.ably.io',
  username: process.env.API_USERNAME || '',
  password: process.env.API_PASSWORD || '',
  timeout: parseInt(process.env.API_TIMEOUT || '30000', 10)
};

export function loadConfig() {
  if (existsSync(CONFIG_FILE)) {
    try {
      const fileConfig = JSON.parse(readFileSync(CONFIG_FILE, 'utf8'));
      return { ...DEFAULT_CONFIG, ...fileConfig };
    } catch (error) {
      console.error('Error reading config file:', error.message);
    }
  }
  return DEFAULT_CONFIG;
}

export function saveConfig(config) {
  try {
    if (!existsSync(CONFIG_DIR)) {
      mkdirSync(CONFIG_DIR, { recursive: true });
    }
    writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving config:', error.message);
    return false;
  }
}

export function getConfig(key) {
  const config = loadConfig();
  return config[key];
}

export function setConfig(key, value) {
  const config = loadConfig();
  config[key] = value;
  return saveConfig(config);
}

export default {
  loadConfig,
  saveConfig,
  getConfig,
  setConfig
};
