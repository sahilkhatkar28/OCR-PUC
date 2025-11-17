# Firebase Authentication Setup Guide

This guide will help you set up Firebase authentication for your OCR React App.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click on "Add project" or "Create a project"
3. Enter your project name (e.g., "OCR PUC")
4. Follow the setup wizard (you can disable Google Analytics if not needed)
5. Click "Create Project"

## Step 2: Register Your Web App

1. In your Firebase project dashboard, click on the **Web icon** (`</>`) to add a web app
2. Register your app with a nickname (e.g., "OCR React App")
3. You don't need to set up Firebase Hosting right now
4. Click "Register app"

## Step 3: Get Your Firebase Configuration

After registering your app, Firebase will show you a configuration object. It looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

**Copy these values!** You'll need them in the next step.

## Step 4: Update Your Firebase Config File

1. Open the file: `src/config/firebase.ts`
2. Replace the placeholder values with your actual Firebase configuration:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "YOUR_ACTUAL_AUTH_DOMAIN",
  projectId: "YOUR_ACTUAL_PROJECT_ID",
  storageBucket: "YOUR_ACTUAL_STORAGE_BUCKET",
  messagingSenderId: "YOUR_ACTUAL_MESSAGING_SENDER_ID",
  appId: "YOUR_ACTUAL_APP_ID"
};
```

## Step 5: Enable Authentication Methods

### Enable Email/Password Authentication

1. In Firebase Console, go to **Authentication** (in the left sidebar)
2. Click on "Get started" if this is your first time
3. Go to the **Sign-in method** tab
4. Click on **Email/Password**
5. Toggle **Enable**
6. Click **Save**

### Enable Google Authentication

1. In the **Sign-in method** tab, click on **Google**
2. Toggle **Enable**
3. Select a support email (your email)
4. Click **Save**

## Step 6: Test Your Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to `http://localhost:5173` (or your dev server URL)

3. You should be redirected to the login page

4. Try creating an account with email/password

5. Try signing in with Google

## Security Rules (Optional but Recommended)

For production, you should set up proper Firebase Security Rules. Go to:
- **Firestore Database** → Rules (if you add Firestore later)
- **Storage** → Rules (if you add Storage later)

## Troubleshooting

### "Firebase: Error (auth/unauthorized-domain)"

**Solution:** Add your domain to authorized domains:
1. Go to Firebase Console → Authentication → Settings
2. Scroll to "Authorized domains"
3. Add your domain (e.g., `localhost` for development, your production domain for production)

### "Firebase: Error (auth/operation-not-allowed)"

**Solution:** Make sure you've enabled the authentication method in Firebase Console (Step 5)

### Google Sign-In Not Working

**Solution:**
1. Check that Google sign-in is enabled in Firebase Console
2. Make sure you've selected a support email
3. Clear your browser cache and try again

## Features Implemented

✅ Email/Password Authentication  
✅ Google Sign-In  
✅ Protected Routes (login required)  
✅ Automatic redirect to login page for unauthenticated users  
✅ Logout functionality  
✅ User profile display in header  
✅ Persistent authentication (auto-login on page refresh)

## How It Works

1. **Authentication State Management**: The `AuthContext` manages the user's authentication state globally
2. **Protected Routes**: The `ProtectedRoute` component checks if a user is logged in before showing content
3. **Auto-redirect**: Unauthenticated users are automatically redirected to `/login`
4. **Logout**: Clicking "Log out" in the header signs the user out and redirects to login

## Additional Resources

- [Firebase Authentication Documentation](https://firebase.google.com/docs/auth)
- [React Firebase Hooks](https://github.com/CSFrequency/react-firebase-hooks)
- [Firebase Console](https://console.firebase.google.com/)

## Need Help?

If you encounter any issues, check:
1. Browser console for error messages
2. Firebase Console → Authentication → Users (to see registered users)
3. Network tab to check if Firebase requests are successful

---

**Note:** Keep your Firebase configuration values secret! Don't commit them to public repositories. Consider using environment variables for production:

```typescript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  // ... other config
};
```

