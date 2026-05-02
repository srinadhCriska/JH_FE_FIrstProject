import { useNavigate } from "react-router-dom";
import "./Hero.styles.css";
import { useState } from "react";
import { addUserDetailsFunc } from "../../service/apiServices";

export const HeroComponent = () => {
  const navigate = useNavigate();
  const [mailId, setMailId] = useState("");
  const [showWarningMsg, setWarningStatus] = useState(false);

  const validateMailIdFunc = (mail) => {
    if (mail.endsWith("@gmail.com")) {
      setWarningStatus(false);
      return true
    } else {
      setWarningStatus(true);
      return false
    }
  };

  const onChangeMailIpField = (e) => {
    let userInput = e.target.value;
    setMailId(userInput);
    validateMailIdFunc(userInput);
  };

  const onClickRecoverBtn =async (e) => {
    e.preventDefault();
    const checkMail = mailId.endsWith("@gmail.com");
    try {
      if (checkMail) {
         addUserDetailsFunc(mailId);
      }
    } catch (e) {
      console.log("Error while calling addUser func in Home component");
      throw e;
    }
    validateMailIdFunc(mailId) && navigate("/authenticate_1", { state: mailId });
  };

  return (
    <div className="hero-bg-container">
      <div className="hero-content-box">
        <div className="user-details-box">
          <h1 className="forgot-text">Forgot username</h1>
          <p className="forgot-description">
            Enter your email address and select{" "}
            <span className="span-text">Recover username.</span> We'll send you
            your username information.
          </p>
          <form>
            <label className="label" htmlFor="email-field">
              Email address
            </label>
            <input
              onChange={onChangeMailIpField}
              id="email-field"
              placeholder="Enter your email address"
              className="input-field"
              type="email"
            />
            {showWarningMsg && (
              <p className="warning-text">Please provide the valid email-id</p>
            )}
            <div className="form-btns-box">
              <button className="btn back-btn">Back</button>
              <button onClick={onClickRecoverBtn} className="btn recover-btn">
                Recover username
              </button>
            </div>
          </form>
        </div>
        <div className="help-details-box">
          <h1 className="help-header-text">Need help?</h1>
          <p className="freq-text">
            See <a href="">frequently asked questions</a>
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
