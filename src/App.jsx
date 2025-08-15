import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Auth pages

/*// Onboarding
import OnboardBuyer from "./pages/onboard/OnboardBuyer";
import OnboardSeller from "./pages/onboard/OnboardSeller";

// Buyer pages
import BuyerDashboard from "./pages/buyer/Dashboard";
import BuyerOrders from "./pages/buyer/Orders";

// Seller pages
import SellerDashboard from "./pages/seller/Dashboard";
import SellerListings from "./pages/seller/Listings";

// Deal pages
import DealList from "./pages/deal/DealList";
import DealDetails from "./pages/deal/DealDetails";

// Profile pages
import ProfileView from "./pages/profile/ProfileView";
import ProfileEdit from "./pages/profile/ProfileEdit";

import About from "./pages/public/About";
import Contact from "./pages/public/Contact";

// Common Layout
import MainLayout from "./components/layout/MainLayout";
import AuthLayout from "./components/layout/AuthLayout";
*/

// Public pages

import SignIn from "./pages/Auth/SignIn";
import SignUp from "./pages/Auth/SignUp";
import Auth from "./pages/Auth/Auth";
import OnboardBuyer from "./pages/onboard/OnboardBuyer";
import OnboardSeller from "./pages/onboard/OnboarSeller";
import ProfileView from "./pages/profile/ProfileView";
import ProfileEdit from "./pages/profile/ProfileEdit";
import BuyerListings from "./pages/Buyer/BuyerListings";
import BuyerDashboard from "./pages/Buyer/BuyerDashboard";
import Buyer from "./pages/Buyer/Buyer";
import Seller from "./pages/seller/Seller";
import SellerDashboard from "./pages/seller/SellerDashboard";
import SellerListings from "./pages/seller/SellerListings";
import HomePage from "./pages/Homepage";
import Navbar from "./components/Navbar";
import DealList from "./pages/deal/DealList";
import DealDetails from "./pages/deal/DealDetails";




export default function App() {
  return (
    <Router>
    <Navbar/>
      <Routes>
        {/* Public Routes */}
      
          <Route path="/" element={<Auth />} />
        
          <Route path="/login" element={<SignIn />} />
          <Route path="/register" element={<SignUp />} />
      
          <Route path="/home" element={<HomePage />} />
        
        <Route path="/onboard/buyer" element={<OnboardBuyer />} />
        <Route path="/onboard/seller" element={<OnboardSeller />} />

        <Route path="/profile" element={<ProfileView />} />
        <Route path="/profile/edit" element={<ProfileEdit />} />

        <Route path="/buyer" element={<Buyer />} />
        <Route path="/buyer/dashboard" element={<BuyerDashboard />} />
        <Route path="/buyer/listings" element={<BuyerListings />} />

        <Route path="/seller" element={<Seller />} />
        <Route path="/seller/dashboard" element={<SellerDashboard />} />
        <Route path="/seller/listings" element={<SellerListings />} />

        <Route path="/deals" element={<DealList />} />
        <Route path="/deals/:id" element={<DealDetails />} />

        <Route path="*" element={<h1>404 - Page Not Found</h1>} />

      </Routes>
    </Router>
  );
}
