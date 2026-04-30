import chalk from 'chalk';
import { readFileSyncWay, readFileAsyncWay } from './reader.js';

console.log(chalk.cyan('sync start'));
const data = readFileSyncWay('hello.txt');
console.log(chalk.green(data));
console.log(chalk.cyan('sync end'));

console.log(chalk.red('async start'));
readFileAsyncWay('hello.txt', (data) => {
  console.log(chalk.yellow(data));
  console.log(chalk.red('async ends'));
});
