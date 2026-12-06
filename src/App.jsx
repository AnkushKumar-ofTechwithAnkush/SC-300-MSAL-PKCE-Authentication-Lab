
import { useState } from "react";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "./authConfig";

function App() {
  const { instance, accounts } = useMsal();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Select the currently signed-in account
  const account = instance.getActiveAccount() || accounts[0];

  // Sign in using Microsoft Entra ID
  const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      await instance.loginRedirect(loginRequest);
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message || "Sign-in failed.");
      setLoading(false);
    }
  };

  // Sign out from Microsoft Entra ID
  const handleLogout = async () => {
    try {
      setLoading(true);
      setError("");

      await instance.logoutRedirect({
        account: account,
        postLogoutRedirectUri: "http://localhost:3000/",
      });
    } catch (err) {
      console.error("Logout error:", err);
      setError(err.message || "Sign-out failed.");
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "650px",
        margin: "80px auto",
        padding: "30px",
        fontFamily: "Arial",
        textAlign: "center",
        border: "1px solid #ddd",
        borderRadius: "12px",
      }}
    >
      <h1>SC300 Training Portal</h1>

      <p>Microsoft Entra ID Authentication Lab</p>

      {!account ? (
        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Signing in..." : "Sign in with Microsoft"}
        </button>
      ) : (
        <>
          <h2>Welcome!</h2>

          <p>
            Signed in as: <strong>{account.username}</strong>
          </p>

          <button onClick={handleLogout} disabled={loading}>
            {loading ? "Signing out..." : "Sign out"}
          </button>
        </>
      )}

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}
    </div>
  );
}

export default App;
