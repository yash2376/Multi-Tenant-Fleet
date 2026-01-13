import { getUser } from "../../utils/auth";
import CompanyOwnerProfile from "./CompanyOwnerProfile";
import DispatcherProfile from "./DispatcherProfile";
import DriverProfile from "./DriverProfile";

const ProfilePage = () => {
  let user = getUser();
  if (!user) return null;
  
  switch (user.role) {
    case "CompanyOwner":
      return <CompanyOwnerProfile />;
    case "Dispatcher":
      return <DispatcherProfile />;
    case "Driver":
      return <DriverProfile />;
    default:
      return null;
  }
};

export default ProfilePage;