# Logging Middleware

## Overview

Simple logging utility for React URL Shortener app to track events and errors.

## Usage

```javascript
import { logEvent } from "./utils/logger";
logEvent("info", "URLs shortened", urlsArray);
logEvent("error", "Invalid URL", invalidUrl);
```

## Function

```javascript
function logEvent(type, message, data) {
  console[type](
    `[${new Date().toISOString()}] [${type.toUpperCase()}] ${message}`,
    data || ""
  );
}
```

## Integration

- Use in UrlForm and RedirectHandler to log events and errors.
- No additional installation required.
