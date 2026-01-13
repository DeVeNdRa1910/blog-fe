# API Troubleshooting Guide

## Common Issues and Solutions

### 1. "Provisional headers are shown" in Chrome DevTools

This warning usually indicates one of these issues:

#### A. CORS (Cross-Origin Resource Sharing) Issues
**Problem:** The backend server is not allowing requests from `http://localhost:3000`

**Solution:** Make sure your FastAPI backend has CORS middleware configured:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Add your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

#### B. Backend Server Not Running
**Problem:** The backend at `http://localhost:8000` is not running

**Solution:** 
1. Start your FastAPI backend server
2. Verify it's running by visiting `http://localhost:8000/docs` in your browser
3. Check the console for any backend errors

#### C. Network Connection Issues
**Problem:** Firewall or network blocking the connection

**Solution:**
1. Check if port 8000 is accessible
2. Verify firewall settings
3. Try accessing the API directly in browser: `http://localhost:8000/blog/`

### 2. "Network error: Unable to connect to the server"

This means the frontend cannot reach the backend.

**Checklist:**
- [ ] Backend server is running
- [ ] Backend is accessible at `http://localhost:8000`
- [ ] No firewall blocking the connection
- [ ] `.env.local` has correct `NEXT_PUBLIC_API_URL` value

### 3. API Returns 401 Unauthorized

**Problem:** Authentication token is missing or invalid

**Solution:**
1. Make sure you're logged in
2. Check if token exists in localStorage: `localStorage.getItem('auth_token')`
3. Verify token format is correct
4. Check backend token validation

### 4. API Returns 404 Not Found

**Problem:** The endpoint doesn't exist or URL is incorrect

**Solution:**
1. Verify the endpoint exists in your FastAPI backend
2. Check the API URL in `.env.local`
3. Test the endpoint directly: `http://localhost:8000/blog/`

## Testing API Connection

1. **Test Backend Directly:**
   ```bash
   curl http://localhost:8000/blog/
   ```

2. **Check Environment Variables:**
   ```bash
   # In your frontend directory
   cat .env.local
   # Should show: NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

3. **Check Browser Console:**
   - Open DevTools (F12)
   - Go to Console tab
   - Look for error messages
   - Go to Network tab to see failed requests

## Quick Fixes

1. **Restart both servers:**
   - Stop frontend (Ctrl+C)
   - Stop backend (Ctrl+C)
   - Start backend first
   - Then start frontend

2. **Clear browser cache:**
   - Hard refresh: Ctrl+Shift+R (Linux/Windows) or Cmd+Shift+R (Mac)
   - Or clear cache in DevTools

3. **Check .env.local file:**
   ```bash
   # Make sure it exists and has correct URL
   echo $NEXT_PUBLIC_API_URL
   ```

