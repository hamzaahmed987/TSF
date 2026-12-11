const isProd = process.env.NODE_ENV === 'production';
const isTest = process.env.NODE_ENV === 'test';

function formatLog(level: string, message: string, meta?: Record<string, unknown>): string {
  const entry: Record<string, unknown> = {
    timestamp: new Date().toISOString(),
    level,
    message,
  };
  if (meta && Object.keys(meta).length > 0) {
    entry.meta = meta;
  }
  return isProd ? JSON.stringify(entry) : `[${level}] ${entry.timestamp} ${message}${meta ? ` ${JSON.stringify(meta)}` : ''}`;
}

export const logger = {
  info: (message: string, meta?: Record<string, unknown>) => {
    if (!isTest) console.log(formatLog('INFO', message, meta));
  },
  warn: (message: string, meta?: Record<string, unknown>) => {
    if (!isTest) console.warn(formatLog('WARN', message, meta));
  },
  error: (message: string, meta?: Record<string, unknown>) => {
    console.error(formatLog('ERROR', message, meta));
  },
  debug: (message: string, meta?: Record<string, unknown>) => {
    if (!isProd && !isTest) console.log(formatLog('DEBUG', message, meta));
  },
};
