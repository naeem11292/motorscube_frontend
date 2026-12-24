
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Public Homepage
import PublicHome from "./pages/PublicHome/PublicHome";
import BikePage from "./pages/Bikes/BikePage";


// Authentication
import SignIn from "./pages/Auth/Login";
import SignUp from "./pages/Auth/Register";
import OTPVerification from "./pages/Auth/OTPVerification";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";
import PasswordResetSuccess from "./pages/Auth/PasswordResetSuccess";

// Dashboard
import Dashboard from "./pages/Dashboard/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import DashboardLayout from "./components/Layout/DashboardLayout";

// Sale and Hire
import AddSale from "./pages/AddSale/AddSale";
import AddHire from "./pages/AddHire/AddHire";

// Business Services Management
import Dealership from "./pages/Dealership/Dealership";
import BusinessServices from "./pages/BusinessServices/BusinessServices";

// Store and Marketplace
import Stores from "./pages/Stores/Stores";
import AdAccessories from "./pages/AdAccessories/AdAccessories";
import Messages from "./pages/Messages/Messages";
import MyItems from "./pages/MyItems/MyItems";

// Profile
import Profile from "./pages/Profile/Profile";

// Wallet
import Wallet from "./pages/Wallet/Wallet";

// Orders
import MyOrders from "./pages/Orders/MyOrders";
import StoreOrders from "./pages/Orders/StoreOrders";
import OrderDetails from "./pages/Orders/OrderDetails";

// Career
import Career from "./pages/Career/Career";

// Public Vehicle Listings
import Listing from "./pages/Listing/Listing";
import ListingDetails from "./pages/Listing/ListingDetails";

// Public Business Listings
import BusinessServicesHome from "./pages/BusinessListings/BusinessServicesHome";
import DealershipListing from "./pages/BusinessListings/DealershipListing";
import InsuranceListing from "./pages/BusinessListings/InsuranceListing";
import LeasingListing from "./pages/BusinessListings/LeasingListing";
import WorkshopListing from "./pages/BusinessListings/WorkshopListing";
import ImporterListing from "./pages/BusinessListings/ImporterListing";
import ExporterListing from "./pages/BusinessListings/ExporterListing";
import DrivingSchoolListing from "./pages/BusinessListings/DrivingSchoolListing";
import ShowroomListing from "./pages/BusinessListings/ShowroomListing";
import DealershipDetails from "./pages/BusinessListings/DealershipDetails";

import ExploreCategory from "./pages/ExploreCategory/ExploreCategory";

import MachineryCategoryDetails from "./pages/MachineryCategoryDetails/MachineryCategoryDetails";
import MachineryDemoDetails from "./pages/MachineryDemoDetails/MachineryDemoDetails";
// Public Parts & Accessories
import AccessoriesListing from "./pages/AccessoriesListing/AccessoriesListing";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC HOMEPAGE */}
        <Route path="/" element={<PublicHome />} />
         {/* PUBLIC BIKE MARKETPLACE */}
         <Route path="/bikes" element={<BikePage />} />
      
        {/* AUTHENTICATION */}
        <Route path="/login" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        <Route
          path="/verify-registration"
          element={<OTPVerification />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/otp-verification"
          element={<OTPVerification />}
        />

        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />

        <Route
          path="/password-reset-success"
          element={<PasswordResetSuccess />}
        />

        {/* PUBLIC VEHICLE CATEGORY EXPLORATION */}
        <Route
          path="/explore/:category"
          element={<ExploreCategory />}
        />

        {/* PROTECTED DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* PROFILE */}
        <Route
          path="/dashboard/profile"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Profile />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* WALLET */}
        <Route
          path="/dashboard/wallet"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Wallet />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* ADD SALE */}
        <Route
          path="/dashboard/add-sale"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AddSale />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* ADD HIRE */}
        <Route
          path="/dashboard/add-hire"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AddHire />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* DEALERSHIP MANAGEMENT */}
        <Route
          path="/dashboard/dealership"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Dealership />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* BUSINESS SERVICES MANAGEMENT */}
        <Route
          path="/dashboard/business-services"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <BusinessServices />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* STORES */}
        <Route
          path="/dashboard/stores"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Stores />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* ACCESSORIES */}
        <Route
          path="/dashboard/ad-accessories"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AdAccessories />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* MESSAGES */}
        <Route
          path="/dashboard/messages"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Messages />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* MY ITEMS */}
        <Route
          path="/dashboard/my-items"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <MyItems />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* PUBLIC VEHICLE LISTINGS */}
        <Route path="/listing" element={<Listing />} />
        {/* PUBLIC PARTS & ACCESSORIES */}
        <Route
         path="/accessories"
         element={<AccessoriesListing />}
/>

        <Route
          path="/listing/sale/:id"
          element={<ListingDetails type="sale" />}
        />

        <Route
          path="/listing/hire/:id"
          element={<ListingDetails type="hire" />}
        />

        {/* PUBLIC BUSINESS SERVICES */}
        <Route
          path="/business-services"
          element={<BusinessServicesHome />}
        />

        {/* OLD URL REDIRECT */}
        <Route
          path="/business-listings"
          element={<Navigate to="/business-services" replace />}
        />

        <Route
          path="/business/dealerships"
          element={<DealershipListing />}
        />
        <Route
          path="/dealership/:id"
          element={<DealershipDetails />}
        />
        <Route
          path="/business/insurance"
          element={<InsuranceListing />}
        />

        <Route
          path="/business/leasing"
          element={<LeasingListing />}
        />

        <Route
          path="/business/workshops"
          element={<WorkshopListing />}
        />

        <Route
          path="/business/importers"
          element={<ImporterListing />}
        />

        <Route
          path="/business/exporters"
          element={<ExporterListing />}
        />

        <Route
          path="/business/driving-schools"
          element={<DrivingSchoolListing />}
        />

        <Route
          path="/business/showrooms"
          element={<ShowroomListing />}
        />

        {/* PROTECTED ORDERS */}
        <Route
          path="/dashboard/orders"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <MyOrders />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/orders/:id"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <OrderDetails />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* STORE OWNER ORDERS */}
        <Route
          path="/dashboard/store-orders"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <StoreOrders />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
            <Route
            path="/machinery-category/:category"
            element={<MachineryCategoryDetails />}
            />

            <Route
            path="machinery-demo/:id"
            element={<MachineryDemoDetails />}
            />
        {/* CAREERS */}
        <Route
          path="/careers"
          element={<Career />}
        />

      </Routes>
      {/*Accessories */}
    </BrowserRouter>
  );
}

export default App;
