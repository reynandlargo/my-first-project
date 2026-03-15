import React from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider, db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";




function Login() {
    const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {

      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {

        navigate("/dashboard");

      } else {

        await setDoc(userRef, {
          email: user.email,
          fullName: user.displayName || "",
          position: "",
          division: "",
          region: "",
          office: "",
          role: "pending",
          status: "pending",
          createdDate: new Date()
        });

        alert("Welcome! Please complete your profile.");

      }

    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Mobile Leave Application</h1>
        <p style={styles.subtitle}>Sign in to continue</p>

        <button style={styles.googleBtn} onClick={handleGoogleLogin}>
          Sign in with Google
        </button>

        <p style={{ margin: "20px 0" }}>OR</p>

        <input 
          type="email" 
          placeholder="Email" 
          style={styles.input}
        />

        <input 
          type="password" 
          placeholder="Password" 
          style={styles.input}
        />

        <button style={styles.loginBtn}>
          Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f9"
  },
  card: {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "10px",
    width: "350px",
    textAlign: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
  },
  title: {
    marginBottom: "5px"
  },
  subtitle: {
    color: "gray",
    marginBottom: "25px"
  },
  googleBtn: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#4285F4",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },
  loginBtn: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2c7be5",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer"
  }
};

export default Login;