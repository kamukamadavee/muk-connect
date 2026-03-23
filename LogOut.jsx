
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    navigate("/");
  }, [setIsLoggedIn, navigate]);

  return (
    <div className="">
      Logging out...
    </div>
  );
};

export default Logout;
