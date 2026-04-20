import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Context from "../context";

export const AuthGoogle = () => {
  const { fetchUserDetails, fetchUserAddToCart } = useContext(Context);
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuth = async () => {
      try {
           // ✅ cookie auto sent
       

        navigate("/");              // ✅ redirect
      } catch (err) {
        console.log("authGoogle error", err);
      }
    };

    handleAuth();
  }, [navigate]);

  return <div>Logging in...</div>;
};