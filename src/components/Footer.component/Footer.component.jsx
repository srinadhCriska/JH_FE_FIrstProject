import "./Footer.styles.css";
import { FiPhone } from "react-icons/fi";
import footerImage from "../../assets/app_footer_logo.png";

export const FooterComponent = () => {
  return (
    <div className="footer-bg-container">
      <div className="top-footer-box">
        <div className="contact-card">
          <FiPhone className="phone-icon" />
          <p className="top-footer-text">Contact us</p>
        </div>
        <ul className="list-items-container">
          <li className="top-footer-text li-item">Legal</li>
          <li className="top-footer-text li-item">Privacy and security</li>
          <li className="top-footer-text li-item">Accessibility</li>
          <li className="top-footer-text li-item">Account Security</li>
          <li className="top-footer-text li-item">Corporate website</li>
        </ul>
      </div>
      <div className="bottom-footer-box">
        <img src={footerImage} alt="footer-logo" className="footer-logo" />
        <div className="btm-footer-text-box">
          <p className="btm-ftr-text">
            John Hancock Retirement Plan Services LLC provides administrative
            and/or recordkeeping services to sponsors or administrators of
            retirement plans through an open-architecture platform. John Hancock
            Trust Company LLC, a New Hampshire non-depository trust company,
            provides trust and custodial services to such plans, offers an
            Individual Retirement Accounts product, and maintains specific
            Collective Investment Trusts. Group annuity contracts and
            recordkeeping agreements are issued by John Hancock Life Insurance
            Company (U.S.A.), Boston, MA (not licensed in NY), and John Hancock
            Life Insurance Company of New York, Valhalla, NY. Product features
            and availability may differ by state. All entities do business under
            certain instances using the John Hancock brand name. Each entity
            makes available a platform of investment alternatives to sponsors or
            administrators of retirement plans without regard to the
            individualized needs of any plan. Unless otherwise specifically
            stated in writing, each entity does not, and is not undertaking to,
            provide impartial investment advice or give advice in a fiduciary
            capacity. Securities are offered through John Hancock Distributors
            LLC, member FINRA, SIPC.
          </p>
          <p className="btm-ftr-text">
            Manulife, Manulife Retirement, Stylized M Design, and Manulife
            Retirement & Stylized M Design are trademarks of The Manufacturers
            Life Insurance Company and John Hancock and the Stylized John
            Hancock Design are trademarks of John Hancock Life Insurance Company
            (U.S.A.). Each are used by it and by its affiliates under license,
            including John Hancock Life Insurance Company of New York.
          </p>
          <p className="btm-ftr-text custom-txt">
            NOT FDIC INSURED. MAY LOSE VALUE. NOT BANK GUARANTEED
          </p>
          <p className="btm-ftr-text custom-text">
            © 2026 Manulife John Hancock. All rights reserved.
          </p>
          <p className="btm-ftr-text">MGR0805254719396</p>
        </div>
      </div>
    </div>
  );
};
