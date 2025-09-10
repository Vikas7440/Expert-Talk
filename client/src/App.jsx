import Navbar from "./component/Navbar";
import HomePage from "./pages/HomePage";
import Experts from "./component/Experts";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Subscription from "./pages/Subscription";
import Favorite_Expert from "./pages/Favorite_Expert";
import Payment from "./pages/Payment";
import Footer from "./component/Footer";
import ExpertCatagory from "./pages/ExpertCatagory";
import ScrollToTop from "./helper/ScrollToTop";
function App() {
  return (
    <>
      <Router>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/expert" element={<Experts />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/fav" element={<Favorite_Expert />} />
          <Route path="/payment-gateway" element={<Payment />} />
          <Route path="/catagory" element={<ExpertCatagory />} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
