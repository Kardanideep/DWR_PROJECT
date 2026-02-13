import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";

import Home from "./pages/Home/Home";
import UserLogin from "./pages/UserLogin/UserLogin";
import UserRegister from "./pages/UserRegister/UserRegister";
import UserOtp from "./pages/UserOtp/UserOtp"
import VendorLogin from "./pages/VendorLogin/VendorLogin";
import VendorRegister from "./pages/VendorRegister/VendorRegister";
import VendorOtp from "./pages/VendorOtp/VendorOtp"
import About from "./pages/About/About";
import Terms from "./pages/Terms/Terms";
import Privacy from "./pages/Privacy/Privacy";
import Refund from "./pages/Refund/Refund";
import Contact from "./pages/Contact/Contact";
import Faq from "./pages/Faq/Faq";
import Search from "./pages/Search/Search";

import Dashboard from "./pages/VendorUth/Dashboard/Dashboard"; 
import Profile from "./pages/VendorUth/Profile/Profile";
import EditProfile from "./pages/VendorUth/EditProfile/EditProfile";
import Leads from "./pages/VendorUth/Leads/Leads";
import Services from "./pages/VendorUth/Services/Services";
import CreateService from "./pages/VendorUth/CreateService/CreateService";
import EditService from "./pages/VendorUth/EditService/EditService";
import NotFound from "./pages/NotFound/Notfound";

import UserProfile from "./pages/UserAuth/Profile/Profile";
import EditUserProfile from "./pages/UserAuth/EditProfile/EditProfile";

import ProtectedRoute from "./components/protectedRoute";

import AdminRoutes from "./Admin/AdminRoutes";
import AdminLogin from "./Admin/Pages/AdminLogin/AdminLogin";

import AdminProtectedRoute from "../src/Admin/Components/AdminProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/otp" element={<UserOtp/>} />
        <Route path="/vendor/login" element={<VendorLogin />} />

        <Route path="/vendor/register" element={<VendorRegister />} />
        <Route path="/vendor/otp" element={<VendorOtp/>} />
        <Route path="/about" element={<About />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/refund" element={<Refund />} />
        <Route path="/contact" element={<Contact />} /> 
        <Route path="/faq" element={<Faq />} />
        <Route path="/search" element={<Search />} />   

        <Route path="/vendor/dashboard" element={ <ProtectedRoute role="vendor"><Dashboard /></ProtectedRoute>} />
        <Route path="/vendor/profile" element={ <ProtectedRoute role="vendor"><Profile /></ProtectedRoute>} />
        <Route path="/vendor/profile/edit" element={<ProtectedRoute role="vendor"><EditProfile /></ProtectedRoute>} />
        <Route path="/vendor/leads" element={<ProtectedRoute role="vendor"><Leads /></ProtectedRoute>} />
        <Route path="/vendor/services" element={<ProtectedRoute role="vendor"><Services /></ProtectedRoute>} />
        <Route path="/vendor/services/create" element={<ProtectedRoute role="vendor"><CreateService /></ProtectedRoute>} />
        <Route path="/vendor/services/:id/edit" element={<ProtectedRoute role="vendor"><EditService /></ProtectedRoute>} />

        <Route path="/user/profile" element={ <ProtectedRoute role="user"><UserProfile /></ProtectedRoute>} />
        <Route path="/user/profile/edit" element={ <ProtectedRoute role="user"><EditUserProfile /></ProtectedRoute>} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/*" element={<AdminProtectedRoute><AdminRoutes /></AdminProtectedRoute>} /> 

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
