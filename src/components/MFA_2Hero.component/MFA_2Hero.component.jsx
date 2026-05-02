import { useNavigate } from "react-router-dom";
import "./MFA_2Hero.styles.css";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";

export const MfaTwoHeroComponent = ({ userOtp }) => {
  const navigate = useNavigate();

  const [otpData, setOtp] = useState("");

  const onClickBackBtn = (e) => {
    e.preventDefault();
    navigate("/authenticate_1");
  };

  const onClickVerifyBtn = () => {
    toast.success("Otp successfully verified");
  };

  useEffect(() => {
    toast.success("Otp received successfully");
    setOtp(userOtp);
  }, [userOtp]);

  return (
    <div className="hero-bg-container">
      <div className="hero-content-box">
        <div className="user-details-box">
          <h1 className="identity-text">Verify your identity</h1>
          <p className="identity-description">
            Do not close this browser window.
          </p>
          <p className="identity-description">
            A security code has been sent to jackDorks*********@mail.com
          </p>
          <ul className="onetime-code-details-box">
            <li className="identity-description">
              This code is valid for 10 minutes.
            </li>
            <li className="identity-description">
              To request a new code, click "Resend security code"
            </li>
            <li className="identity-description">
              You will be locked out after too many failed login attempts
            </li>
          </ul>
          <form className="form-styles">
            <label className="label-style" htmlFor="email-field">
              Enter your security code{" "}
            </label>
            <input
              id="email-field"
              placeholder="Your security code"
              className="inpt-field"
              onChange={() => {
                console.log("Hii");
              }}
              type="text"
              value={otpData}
            />
            <p className="resend-style-btn">Resend Code</p>
            <div className="form-btns-box">
              <button
                type="button"
                onClick={onClickBackBtn}
                className="btn back-btn"
              >
                Back
              </button>
              <button
                type="button"
                onClick={onClickVerifyBtn}
                className="btn recover-btn"
              >
                Verify
              </button>
            </div>
          </form>
        </div>
        <div className="help-details-box">
          <h1 className="help-header-text">Need help?</h1>
          <p className="freq-text">
            If you no longer have access to any of the contact methods, please{" "}
            <a href="">contact us</a>
          </p>
          <hr className="line-brake" />
          <p className="description-text">
            Access and use of this website and mobile app are for authorized
            users only.
          </p>
        </div>
      </div>
    </div>
  );
};
