# SecureVerse Frontend

The standalone HTML interface is served by the Express backend so that browser requests to `/api/*` remain same-origin and can use the authentication cookie.

Start the app using the PowerShell instructions in the repository [README](../README.md). Do not open the HTML files directly from disk; direct file access does not provide the backend API.
