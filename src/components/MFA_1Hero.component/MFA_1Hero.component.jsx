import { useEffect, useState } from "react";
import "./MFA_1.styles.css";
import { v4 as uuidv4 } from "uuid";

import { useNavigate } from "react-router-dom";
import { getUserDetailsFunc } from "../../service/apiServices";
export const MfaOneHeroComponent = ({mailId}) => {
  const [userDetails, setUserDetails] = useState([]);
  const [isRadioClicked,setBtnStatus]=useState(false);
  const[showWarningMsg,setWarningStatus]=useState(false);
  const [randomPhnNum,setRandomPhnNum]=useState(null);
  const navigate = useNavigate();
  
  useEffect(() => {
    const generateOtp = async() => {
     try{
        let dbResponse= await getUserDetailsFunc()
        console.log("Response received in MFA_1 hero comp");
        setUserDetails(dbResponse)
     }
     catch(e){
        console.log("Error while calling get users func in MFA_1 Comp");
        throw e 
     }
  
    };
    generateOtp();
  }, []);
  
  let loginOtp;
  userDetails.filter((eachUser)=>{
      if(eachUser.email === mailId){
         loginOtp=eachUser.otp
      }
  })
 
  console.log(loginOtp ,"Otp Received");
  

  const onClickSendBtn = (e) => {
    e.preventDefault();
    console.log(userDetails); 
    !isRadioClicked&&setWarningStatus(true)
    isRadioClicked&&navigate("/authenticate_2", { state: loginOtp });
  };

  const onClickBackBtn = (e) => {
    e.preventDefault();
    navigate("/");
  };
  
  const onClickRadioBtn=()=>{
      setBtnStatus(true)
  }

  useEffect(()=>{
       let randNum=Math.floor(1000+Math.random()*10000)
       setRandomPhnNum(randNum)
  },[])

  return (
    <div className="hero-bg-container">
      <div className="hero-content-box">
        <div className="user-details-box">
          <h1 className="identity-text">Verify your identity</h1>
          <p className="identity-description">
            We are commited to protecting your personal information and we use
            security measures and safegaurd to keep your information safe.
            Please choose one of the contact methods below to receive a security
            code.
          </p>
          <form>
            <div className="each-btn">
              <input
                className="inpt-mf-1-field"
                type="radio"
                value="text"
                name="radioText"
                id="text-field1"
                onClick={onClickRadioBtn}
              />
              <label className="label" htmlFor="text-field1">
                Text me at XXX-XXX-{randomPhnNum}
              </label>
            </div>
            <div className="each-btn">
              <input
                className="inpt-mf-1-field"
                type="radio"
                value="mail"
                name="radioText"
                id="text-field2"
                 onClick={onClickRadioBtn}
              />
              <label className="label" htmlFor="text-field2">
                Email me at {mailId}
              </label>
            </div>
            <div className="each-btn">
              <input
                className="inpt-mf-1-field"
                type="radio"
                value="call"
                name="radioText"
                onClick={onClickRadioBtn}
                id="text-field3"
              />
              <label className="label" htmlFor="text-field3">
                Call me at XXX-XXX-{randomPhnNum}
              </label>
            </div>
            {showWarningMsg && <p className="warning-text">Please choose any one of the options</p>}
            <div className="form-btns-box">
              <button onClick={onClickBackBtn} className="btn back-btn">
                Back
              </button>
              <button onClick={onClickSendBtn} className="btn recover-btn">
                Send Code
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
