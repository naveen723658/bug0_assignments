import { FullConfig } from '@playwright/test';
import fs from 'fs';
import path from 'path';

// Use plain console logging here
const globalLogger = {
  info: (msg: string) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [INFO] [GlobalTeardown] ${msg}`);
  },
  error: (msg: string, error?: Error) => {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] [ERROR] [GlobalTeardown] ${msg}${error ? '\\n' + error.stack : ''}`);
  },
  warn: (msg: string) => {
    const timestamp = new Date().toISOString();
    console.warn(`[${timestamp}] [WARN] [GlobalTeardown] ${msg}`);
  }
};

async function globalTeardown(config: FullConfig) {
  globalLogger.info('Starting global teardown...');

  // Generate test execution summary
  const summaryData = {
    timestamp: new Date().toISOString(),
    testRunId: Date.now(),
    environment: process.env.NODE_ENV || 'development',
    totalProjects: config.projects?.length || 0,
    artifactsGenerated: {
      screenshots: countFilesInDirectory('test-results/screenshots'),
      videos: countFilesInDirectory('test-results/videos'),
      networkLogs: countFilesInDirectory('test-results/network-logs'),
      consoleLogs: countFilesInDirectory('test-results/console-logs')
    }
  };

  // Save summary to file
  const summaryPath = 'test-results/execution-summary.json';
  fs.writeFileSync(summaryPath, JSON.stringify(summaryData, null, 2));
  globalLogger.info(`Test execution summary saved to ${summaryPath}`);

  // Cleanup old artifacts
  await cleanupOldArtifacts();

  globalLogger.info('Global teardown completed successfully');
}

function countFilesInDirectory(dirPath: string): number {
  try {
    if (!fs.existsSync(dirPath)) return 0;
    return fs.readdirSync(dirPath).length;
  } catch (error) {
    globalLogger.error(`Error counting files in ${dirPath}`, error as Error);
    return 0;
  }
}

async function cleanupOldArtifacts(): Promise<void> {
  const artifactDirs = [
    'test-results/screenshots',
    'test-results/videos',
    'test-results/console-logs'
  ];

  for (const dir of artifactDirs) {
    try {
      if (fs.existsSync(dir)) {
        const files = fs.readdirSync(dir)
          .map(fileName => ({
            name: fileName,
            path: path.join(dir, fileName),
            time: fs.statSync(path.join(dir, fileName)).mtime.getTime()
          }))
          .sort((a, b) => b.time - a.time);

        if (files.length > 20) {
          const filesToDelete = files.slice(20);
          filesToDelete.forEach(file => {
            fs.unlinkSync(file.path);
            globalLogger.info(`Cleaned up old artifact: ${file.name}`);
          });
        }
      }
    } catch (error) {
      globalLogger.warn(`Failed to cleanup directory ${dir}: ${error}`);
    }
  }
}

export default globalTeardown;
