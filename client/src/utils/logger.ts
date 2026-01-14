const logLevel = 'info'; // 'debug', 'info', 'warn', 'error'

const levels = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3,
};

class Logger {
    log(level: keyof typeof levels, message: string, data?: any) {
        if (levels[level] >= levels[logLevel as keyof typeof levels]) {
            const timestamp = new Date().toISOString();
            const logMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}`;

            switch (level) {
                case 'debug':
                case 'info':
                    console.log(logMessage, data || '');
                    break;
                case 'warn':
                    console.warn(logMessage, data || '');
                    break;
                case 'error':
                    console.error(logMessage, data || '');
                    break;
            }
        }
    }

    debug(message: string, data?: any) {
        this.log('debug', message, data);
    }

    info(message: string, data?: any) {
        this.log('info', message, data);
    }

    warn(message: string, data?: any) {
        this.log('warn', message, data);
    }

    error(message: string, data?: any) {
        this.log('error', message, data);
    }
}

const logger = new Logger();
export default logger;
