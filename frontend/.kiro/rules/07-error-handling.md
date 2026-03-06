# Error Handling & Logging

## 22. ERROR HANDLING STANDARDS

App Router error boundaries are mandatory.

Create:
```
app/error.tsx
app/not-found.tsx
```

Never expose raw error messages to users.

API responses must follow standard format:

```typescript
{
  success: boolean
  data?: T
  error?: string
}
```

Services must throw typed errors.
UI must display user-friendly messages.

---

## 23. LOGGING RULES

Console logs are forbidden in production.

Use structured logging library.

Logs must include:
- message
- level (info, warn, error)
- timestamp

Errors must always be logged before being thrown.

Future integration recommended:
Sentry or similar error monitoring.

### Example Logger:

```typescript
// utils/logger.ts
type LogLevel = 'info' | 'warn' | 'error';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  data?: any;
}

class Logger {
  private log(level: LogLevel, message: string, data?: any) {
    const entry: LogEntry = {
      level,
      message,
      timestamp: new Date().toISOString(),
      data,
    };

    if (process.env.NODE_ENV === 'development') {
      console[level](entry);
    }

    // In production, send to logging service
    // e.g., Sentry, LogRocket, etc.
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

export const logger = new Logger();
```
