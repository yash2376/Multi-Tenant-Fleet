import { useEffect, useState } from 'react';
import { User, Mail, Phone, CreditCard, Save, Truck } from 'lucide-react';
import { getUser } from '../../utils/auth';
import { GetDriverData, UpdateDriverProfile } from '../../dataAccess/editProfileDAL';
import type { UpdateDriverProfilePayload } from '../../type/user';

const DriverProfile = () => {
  const user = getUser();
  const driverId = user?.driverId;

  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'John Driver',
    email: user?.email ?? 'driver@example.com',
    phone: '+1 (555) 987-6543',
    licenseNumber: 'DL-987654321',
    licenseExpiry: '2026-05-20',
    companyCode: 'COMP-001',
  });

  useEffect(() => {
    if (!driverId) return;

    const fetchDriver = async () => {
      try {
        const data = await GetDriverData(driverId);

        setProfile({
          name: data.fullName,
          email: data.email,
          phone: data.phoneNumber ?? "",
          licenseNumber: data.licenseNumber,
          licenseExpiry: data.licenseExpiryDate
            ? data.licenseExpiryDate.split("T")[0]
            : "",
          companyCode: String(data.companyId),
        });
      } catch (error) {
        console.error("Failed to fetch driver profile", error);
      }
    };

    fetchDriver();
  }, [driverId]);

  const handleChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    const payload: UpdateDriverProfilePayload = {
        driverId: driverId!,
        userId: user?.userId!,
        fullName: profile.name,
        email: profile.email,
        phoneNumber: profile.phone,
        companyId: Number(profile.companyCode),
        licenseNumber: profile.licenseNumber,
        licenseExpiryDate: profile.licenseExpiry.split("T")[0],
        availabilityStatus : "Available"
      };
    try {
        await UpdateDriverProfile(payload);
        setIsEditing(false);
      } catch (error) {
        console.error("Failed to update driver profile", error);
      }
  };

  return (
    <div className="mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Driver Profile</h1>
          <p className="text-gray-600">Manage your driver information</p>
        </div>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg"
          >
            Edit Profile
          </button>
        ) : (
          <div className="flex space-x-2">
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-gray-200">
          <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center">
            <Truck className="w-10 h-10 text-teal-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">{profile.name}</h2>
            <p className="text-sm text-gray-600">Driver</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            {isEditing ? (
              <input
                value={profile.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2 text-gray-800">
                <User className="w-5 h-5 text-gray-500" />
                <span>{profile.name}</span>
              </div>
            )}
          </div>

          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            {isEditing ? (
              <input
                value={profile.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2 text-gray-800">
                <Phone className="w-5 h-5 text-gray-500" />
                <span>{profile.phone}</span>
              </div>
            )}
          </div> */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            {isEditing ? (
              <input
                value={profile.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2 text-gray-800">
                <Mail className="w-5 h-5 text-gray-500" />
                <span>{profile.email}</span>
              </div>
            )}
          </div>

          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company ID / Code</label>
            {isEditing ? (
              <input
                value={profile.companyCode}
                onChange={(e) => handleChange('companyCode', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2 text-gray-800">
                <CreditCard className="w-5 h-5 text-gray-500" />
                <span>{profile.companyCode}</span>
              </div>
            )}
          </div> */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">License Number</label>
            {isEditing ? (
              <input
                value={profile.licenseNumber}
                onChange={(e) => handleChange('licenseNumber', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2 text-gray-800">
                <CreditCard className="w-5 h-5 text-gray-500" />
                <span>{profile.licenseNumber}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">License Expiry Date</label>
            {isEditing ? (
              <input
                type="date"
                value={profile.licenseExpiry}
                onChange={(e) => handleChange('licenseExpiry', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <span className="text-gray-800">{profile.licenseExpiry}</span>
            )}
          </div>
        </div>
      </div>

      {/* {isEditing && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Change Password</h3>
          <div className="space-y-4">
            <input type="password" placeholder="Current Password" className="w-full px-4 py-2 border rounded-lg" />
            <input type="password" placeholder="New Password" className="w-full px-4 py-2 border rounded-lg" />
            <input type="password" placeholder="Confirm New Password" className="w-full px-4 py-2 border rounded-lg" />
          </div>
        </div>
      )} */}
    </div>
  );
};

export default DriverProfile;