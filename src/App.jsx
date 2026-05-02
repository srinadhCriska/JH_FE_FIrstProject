import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./App.css";

import { Layout } from "./layout/layout";
import { Home } from "./pages/Home/Home.page";
import { MfaOnePage } from "./pages/MFA_1/MFA.page";
import { MfaTwoPage } from "./pages/MFA_2/MFA_2.page";

const App = () => {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/authenticate_1" element={<MfaOnePage />}></Route>
          <Route path="/authenticate_2" element={<MfaTwoPage />}></Route>
        </Route>
      </Routes>
    </>
  );
};

export default App;
