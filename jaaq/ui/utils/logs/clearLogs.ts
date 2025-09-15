import fs from 'fs';
import path from 'path';
import logger from '../../../logger';

const logFilePath = path.join(__dirname, '../../combined.log');

export function clearLogs() {
  fs.unlink(logFilePath, (err) => {
    if (err) {
      logger.info('Failed to delete file:', err);
    } else {
      logger.info('Deleted file:', logFilePath);
    }
  });
}
