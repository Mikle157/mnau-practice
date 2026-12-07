import { EventEmitter } from 'events';
import chalk from 'chalk';

export const logger = new EventEmitter();

logger.on('log', ({ level, message }) => {
  const timestamp = new Date().toLocaleString();
  const normalizedLevel = level.toLowerCase();

  if (normalizedLevel === 'info') {
    console.log(chalk.green(`[${timestamp}] | INFO: ${message}`));
  } else if (normalizedLevel === 'warning') {
    console.log(chalk.yellow(`[${timestamp}] | WARNING: ${message}`));
  } else if (normalizedLevel === 'error') {
    console.log(chalk.red(`[${timestamp}] | ERROR: ${message}`));
  } else {
    console.log(`[${timestamp}] | ${level.toUpperCase()}: ${message}`);
  }
});
