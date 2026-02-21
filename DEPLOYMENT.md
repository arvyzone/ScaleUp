# Deployment Guide for ScaleUp.ai

This application is a Node.js + Express application with a vanilla HTML/CSS/JS frontend.

## Architecture
- **Frontend**: Static files served from `/public`. No build step required.
- **Backend**: Node.js/Express server in `/server/app.js`.
- **Database**: In-memory mock data (for demo). Replace with MongoDB/Postgres for production.

## Deployment Options

### Option 1: Hostinger VPS (Recommended)
1.  **Get a VPS**: Purchase a VPS plan (Ubuntu 22.04/24.04).
2.  **Install Node.js**:
    ```bash
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
    ```
3.  **Upload Code**: Clone repo or upload files.
4.  **Install Dependencies**:
    ```bash
    npm install
    ```
5.  **Run Server**:
    ```bash
    npm install -g pm2
    pm2 start server/app.js --name scaleup
    ```
6.  **Nginx**: Configure Nginx to proxy port 80 to 3000.

### Option 2: Render / Railway (PaaS)
1.  **Connect Repo**: Link your GitHub repository.
2.  **Build Command**: `npm install`
3.  **Start Command**: `node server/app.js`
4.  **Environment Variables**:
    - `PORT`: 3000 (or provided by platform)
    - `STRIPE_SECRET_KEY`: Your Stripe Secret Key
    - `RAZORPAY_KEY_ID`: Your Razorpay Key ID
    - `RAZORPAY_KEY_SECRET`: Your Razorpay Secret

### Option 3: Netlify (Frontend Only)
*Note: This will only host the static files. The backend APIs (checkout) will not work unless you deploy the backend separately.*
1.  **Build Settings**:
    - **Publish directory**: `public`
    - **Build command**: (Leave empty)

## Environment Variables
Create a `.env` file in the root directory:
```
PORT=3000
APP_URL=https://your-domain.com
STRIPE_SECRET_KEY=sk_test_...
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...
```

## Domain Setup
Register `ScaleUp.ai` on Hostinger or Namecheap and point the A record to your VPS IP or CNAME to your PaaS provider.
