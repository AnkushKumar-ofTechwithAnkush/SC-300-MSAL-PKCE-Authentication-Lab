# SC-300 Advanced Practical Lab: Test Authentication Using MSAL and PKCE

Welcome to the **SC-300 Microsoft Identity and Access Administrator** practical lab by TechwithAnkush.

In this lab, you will learn how to implement Microsoft Entra ID authentication in a React application using the Microsoft Authentication Library (MSAL).

## What You Will Learn

- Register an application in Microsoft Entra ID.
- Configure Single Page Application (SPA) authentication.
- Understand OAuth 2.0 Authorization Code Flow with PKCE.
- Integrate MSAL with a React application.
- Sign in and sign out using Microsoft Entra ID.
- Retrieve the signed-in user's profile using Microsoft Graph API.

## Technologies Used

- React
- Vite
- JavaScript
- Microsoft Entra ID
- Microsoft Authentication Library (MSAL)
- Microsoft Graph API

## Prerequisites

- Node.js and npm installed.
- A Microsoft Entra ID tenant.
- Access to the Microsoft Entra admin center.
- A registered application in Microsoft Entra ID.

## Step 1: Clone the Repository

```bash
git clone https://github.com/AnkushKumar-ofTechwithAnkush/SC-300-MSAL-PKCE-Authentication-Lab.git
```

Navigate into the project:

```bash
cd SC-300-MSAL-PKCE-Authentication-Lab
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Configure Microsoft Entra ID

In the Microsoft Entra admin center:

1. Navigate to Identity → Applications → App registrations.
2. Open your registered application.
3. Select Authentication.
4. Add a Single-page application platform.
5. Configure this redirect URI:

```text
http://localhost:3000/
```

6. Under API permissions, add Microsoft Graph delegated permission:

```text
User.Read
```

7. Grant consent if required by your tenant's consent policy.

## Step 4: Configure MSAL

Open:

```text
src/authConfig.js
```

Replace the placeholder values with your own application details:

```javascript
clientId: "YOUR_CLIENT_ID",
authority: "https://login.microsoftonline.com/YOUR_TENANT_ID",
redirectUri: "http://localhost:3000/"
```

Use your own Client ID and Tenant ID from the App registration Overview page.

**Important:** Never add a client secret to a browser-based SPA.

## Step 5: Run the Application

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000/
```

## Step 6: Test Authentication

1. Click **Sign in with Microsoft**.
2. Select your Microsoft account.
3. Complete authentication.
4. Verify that the application displays your signed-in account.
5. Test the Microsoft Graph profile request if included in the lab.
6. Click Sign out to test logout.

## Understanding PKCE

MSAL handles the PKCE process automatically for the supported authorization code flow.

PKCE protects the authorization code exchange using a Code Verifier and Code Challenge.

You do not need to manually generate these values when using MSAL correctly.

## Important Notes

- Use your own Microsoft Entra application registration.
- Configure the redirect URI correctly.
- Make sure the required API permissions are granted.
- Do not upload passwords, client secrets, access tokens, or other credentials.
- This repository is intended for educational and practical learning.

## Learning Resource

This repository accompanies the SC-300 advanced practical lab video on the **TechwithAnkush** YouTube channel.

YouTube: https://www.youtube.com/@AnkushKumar-ofTechwithAnkush

---

**Created for SC-300 learners by TechwithAnkush**