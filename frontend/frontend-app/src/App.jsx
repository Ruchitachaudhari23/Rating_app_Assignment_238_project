import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Admin pages
import AdminDashboard from "./pages/AdminDashboard";
import AddUser from "./pages/AddUser";
import AddStore from "./pages/AddStore";
import ViewUsers from "./pages/ViewUsers";
import ViewStores from "./pages/ViewStores";

// User Pages
import NavbarUser from "./components/NavbarUser";
import HomeUser from "./pages/HomeUser";
import StoresUser from "./pages/StoresUser";
import RatingsUser from "./pages/RatingsUser";
import UserAccount from "./pages/UserAccount";
import LogoutUser from "./pages/LogoutUser";

// store owner
import StoreOwnerDashboard from "./pages/StoreOwnerDashboard";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/add-user" element={<AddUser />} />
        <Route path="/admin/add-store" element={<AddStore />} />
        <Route path="/admin/users" element={<ViewUsers />} />
        <Route path="/admin/stores" element={<ViewStores />} />

         {/* User */}
        <Route path="/user/home" element={<><NavbarUser /><HomeUser /></>} />
        <Route path="/user/stores" element={<><NavbarUser /><StoresUser /></>} />
        <Route path="/user/ratings" element={<><NavbarUser /><RatingsUser /></>} />
        <Route path="/user/account" element={<><NavbarUser /><UserAccount /></>} />
        <Route path="/user/logout" element={<><NavbarUser /><LogoutUser /></>} />

        {/* store owner */}
        <Route path="/owner/dashboard" element={<StoreOwnerDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;



