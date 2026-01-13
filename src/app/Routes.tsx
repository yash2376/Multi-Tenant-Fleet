import { Routes, Route, Navigate } from "react-router-dom";
import SignIn from "../pages/SignIn";
import SignUp from "../pages/SignUp";
import AuthLayout from "./AuthLayout";
import DashboardLayout from "../pages/Dashboard/DashboardLayout";
import CompanyDashboard from "../pages/Dashboard/CompanyDashboard";
import DispatcherDashboard from "../pages/Dashboard/DispatcherDashboard";
import DriverDashboard from "../pages/Dashboard/DriverDashboard";
import { Vehicles } from "../pages/Vehicles/Vehicles";
import AddVehicles from "../pages/Vehicles/AddVehicles";
import ProfilePage from "../pages/Profile/ProfilePage";
import Dispatchers from "../pages/Dispatcher/Dispatchers";
import AddDispatcher from "../pages/Dispatcher/AddDispatcher";
import Drivers from "../pages/Driver/Drivers";
import AddDriver from "../pages/Driver/AddDriver";
import Trips from "../pages/Trips/Trips";
import TripAdd from "../pages/Trips/TripAdd";
import TripDecisionPage from "../pages/Trips/TripDecisionPage";
import StartedTripPage from "../pages/Trips/StartedTripPage";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import AssignedVehicles from "../pages/Driver/AssignedVehicles";
import SuperAdminUsers from "../pages/SuperAdmin/SuperAdminUsers";
import SuperAdminCompanies from "../pages/SuperAdmin/SuperAdminCompanies";

const AppRoutes = () => {
  return (
    <Routes>

      {/* PUBLIC ROUTES */}
      <Route element={<AuthLayout />}>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <SignIn />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <SignUp />
            </PublicRoute>
          }
        />
      </Route>

      <Route
          path="/forgotpassword"
          element={
            <PublicRoute>
              <ForgotPassword />
            </PublicRoute>
          }
        />

      <Route path="/reset-password" element={<ResetPassword />} />

      {/* PROTECTED ROUTES */}
      <Route element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        {/* DASHBOARD */}
        <Route path="/dashboard">
          <Route index element={<CompanyDashboard />} />
          <Route path="dispatcher" element={<DispatcherDashboard />} />
          <Route path="driver" element={<DriverDashboard />} />
        </Route>

        <Route path="/superadmin">
          <Route path="users" element={<SuperAdminUsers />} />
          <Route path="companies" element={<SuperAdminCompanies />} />
        </Route>

        {/* VEHICLES */}
        <Route path="/vehicles">
          <Route index element={<Vehicles />} />
          <Route path="add" element={<AddVehicles />} />
          <Route path="edit/:vehicleId" element={<AddVehicles />} />
        </Route>

        {/* DISPATCHERS */}
        <Route path="/dispatchers">
          <Route index element={<Dispatchers />} />
          <Route path="add" element={<AddDispatcher />} />
          <Route path="edit/:userId" element={<AddDispatcher />} />
        </Route>

        <Route path="/drivers">
          <Route index element={<Drivers />} />
          <Route path="add" element={<AddDriver />} />
          <Route path="edit/:driverId" element={<AddDriver />} />
          <Route path="assignedvehicles" element={<AssignedVehicles />} />
        </Route>
        
        {/* TRIPS */}
        <Route path="/trips">
          <Route index element={<Trips />} />
          <Route path="add" element={<TripAdd />} />
          <Route path="edit/:tripId" element={<TripAdd />} />
          <Route path=":tripId/action" element={<TripDecisionPage />} />
          <Route path="driver/:driverId/started" element={<StartedTripPage />} />
        </Route>

        {/* PROFILE */}
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;