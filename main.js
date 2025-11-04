#!/usr/bin/env node

/**
 * Main Entry Point for Juwara Solutions Application
 * 
 * This file serves as the main entry point for the Next.js application.
 * It can be used for custom server setup, application initialization, or as a utility entry point.
 */

const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

// Get environment variables
const dev = process.env.NODE_ENV !== 'production';
const hostname = process.env.HOSTNAME || '0.0.0.0';
const port = parseInt(process.env.PORT || '3000', 10);

// Initialize Next.js app
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

// Prepare the app
app.prepare().then(() => {
  // Create custom server if needed
  createServer(async (req, res) => {
    try {
      // Parse request URL
      const parsedUrl = parse(req.url, true);
      
      // Handle the request with Next.js
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  })
    .once('error', (err) => {
      console.error('Server error:', err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
      console.log(`> Environment: ${dev ? 'development' : 'production'}`);
      
      // Kill any existing processes on port 3000 for dev mode
      if (dev) {
        try {
          const { execSync } = require('child_process');
          execSync(`lsof -ti:${port} | xargs kill -9 2>/dev/null || true`);
        } catch (_err) {
          // Ignore errors if port is not in use
        }
      }
    });
});

// Export for use as a module
module.exports = app;

const track = document.querySelector('.logo‑track');
const logos = track.children;
for (let i = 0; i < logos.length/2; i++) {
  track.appendChild(logos[i].cloneNode(true));
}
// Optionally set animation duration based on track width:
const width = track.scrollWidth;
const duration = width / 100; // e.g., 100px per second
track.style.animationDuration = `${duration}s`;


