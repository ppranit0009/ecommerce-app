# Deployment Guide

This guide will help you deploy the ShopZone e-commerce application to production.

## Prerequisites

- MongoDB Atlas account (free tier available)
- Stripe account (for payments)
- Netlify account (for frontend)
- Render or Railway account (for backend)

## Step 1: Set up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account
2. Create a new cluster (free tier M0 is sufficient)
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database user password
6. Save the connection string for later

## Step 2: Set up Stripe

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Create an account
3. Get your API keys from Developers → API keys
4. Use test keys for development
5. Save both publishable key and secret key

## Step 3: Deploy Backend (Render)

### Option A: Using Render

1. Go to [Render](https://render.com/) and create an account
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - Name: `shopzone-api`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Root Directory: `backend`
5. Add Environment Variables:
   ```
   NODE_ENV=production
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_random_secret_key
   STRIPE_SECRET_KEY=sk_test_your_key
   STRIPE_PUBLISHABLE_KEY=pk_test_your_key
   FRONTEND_URL=https://your-netlify-app.netlify.app
   ```
6. Click "Create Web Service"

### Option B: Using Railway

1. Go to [Railway](https://railway.app/) and create an account
2. Create a new project
3. Deploy from GitHub repo
4. Set the same environment variables as above
5. Deploy

## Step 4: Deploy Frontend (Netlify)

### Option A: Manual Deploy

1. Build the frontend locally:
   ```bash
   cd frontend
   npm install
   npm run build
   ```

2. Go to [Netlify](https://www.netlify.com/) and create an account
3. Drag and drop the `frontend/build` folder to Netlify
4. Configure environment variables:
   - Go to Site Settings → Environment Variables
   - Add: `REACT_APP_API_URL=https://your-backend-url/api`

### Option B: Git-based Deploy

1. Push your code to GitHub
2. Go to Netlify → "Add new site" → "Import from Git"
3. Connect your GitHub repository
4. Configure build settings:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `build`
5. Add environment variable: `REACT_APP_API_URL`
6. Deploy

## Step 5: Update Environment Variables

After deployment, update the `FRONTEND_URL` in your backend to match your Netlify URL:

```
FRONTEND_URL=https://your-app-name.netlify.app
```

## Step 6: Seed the Database

Once your backend is deployed, seed the database with sample products:

1. Go to your Render/Railway dashboard
2. Open the "Shell" or "Console"
3. Run: `node seed.js`

## Demo Mode (No Real Payments)

The application is configured to work in demo mode with simulated payments. For real payments:

1. Add your actual Stripe keys
2. Uncomment the real Stripe integration code in `Checkout.js`
3. Use real card details for testing

## Free Hosting Limits

### MongoDB Atlas (Free Tier)
- 512 MB storage
- Shared RAM
- Perfect for demo/development

### Render (Free Tier)
- Spins down after 15 min of inactivity
- Takes 30 seconds to wake up
- 750 hours/month

### Netlify (Free Tier)
- 100 GB bandwidth/month
- 300 build minutes/month
- Custom domains supported

## Troubleshooting

### CORS Errors
Make sure `FRONTEND_URL` in backend matches your Netlify URL exactly.

### 404 Errors on Refresh
The `_redirects` file should handle this. If not, check Netlify redirect rules.

### Database Connection Failed
- Check if IP is whitelisted in MongoDB Atlas
- Verify connection string format
- Ensure password is URL-encoded if it has special characters

## Support

For issues or questions, please refer to the project documentation or create an issue on GitHub.
