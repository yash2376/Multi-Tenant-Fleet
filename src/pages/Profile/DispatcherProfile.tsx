import { useEffect, useState } from 'react';
import { User, Mail, Building2, Save } from 'lucide-react';
import { GetDispatcherData, UpdateDispatcherProfile } from '../../dataAccess/editProfileDAL';
import type { DispatcherApiResponse, DispatcherProfileState, UpdateDispatcherProfilePayload } from '../../type/user';
import { getUser } from '../../utils/auth';
import { toast } from 'react-toastify';

const DispatcherProfile = () => {
  const user = getUser();
  const userId = user?.userId;
  const companyId = user?.companyId;
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState<DispatcherProfileState>({
    name: '',
    email: '',
    companyName: '',
    address: '',
    department: '',
    employeeId: '',
  });

  useEffect(() => {
    const fetchDispatcher = async () => {
      try {
        const data: DispatcherApiResponse = await GetDispatcherData(userId ? userId : 0);

        setProfile({
          name: data.fullName,
          email: data.email,
          companyName: data.companyName,
          address: '',
          department: '',
          employeeId: '',
        });
      } catch (error) {
        console.error('Failed to fetch dispatcher data', error);
      }
    };

    fetchDispatcher();
  }, []);

  const handleChange = (field: keyof DispatcherProfileState, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    const payload: UpdateDispatcherProfilePayload = {
        userId: userId!,
        fullName: profile.name,
        email: profile.email,
        companyId: Number(companyId),
        companyName : profile.companyName
      };

      try {
        const res = await UpdateDispatcherProfile(payload);
        toast.success(res.message);
        setIsEditing(false);
      } catch (error: any) {
        toast.error(error?.response?.data?.message || "Update failed");
      }
    setIsEditing(false);
  };

  return (
    <div className="mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Profile Settings</h1>
          <p className="text-gray-600">Manage your personal information</p>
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
            <User className="w-10 h-10 text-teal-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">{profile.name}</h2>
            <p className="text-sm text-gray-600">Dispatcher</p>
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
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-gray-500" />
                <span>{profile.name}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            {isEditing ? (
              <input
                value={profile.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed focus:outline-none"
              />
            ) : (
              <div className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-gray-500" />
                <span>{profile.email}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Name
            </label>
            {isEditing ? (
              <input
              type="text"
              value={profile.companyName}
              disabled
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed focus:outline-none"
              />
            ) : (
                <div className="relative">
                <Building2 className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                type="text"
                value={profile.companyName}
                disabled
                className="w-full pl-10 pr-4 py-2  rounded-lg bg-transparent text-gray-800 cursor-not-allowed"
                />
            </div>
            )}
          </div>

          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
            {isEditing ? (
              <input
                value={profile.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-gray-500" />
                <span>{profile.address}</span>
              </div>
            )}
          </div> */}

          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
            {isEditing ? (
              <input
                value={profile.department}
                onChange={(e) => handleChange('department', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2">
                <Building2 className="w-5 h-5 text-gray-500" />
                <span>{profile.department}</span>
              </div>
            )}
          </div> */}

          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Employee ID</label>
            {isEditing ? (
              <input
                value={profile.employeeId}
                onChange={(e) => handleChange('employeeId', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2">
                <CreditCard className="w-5 h-5 text-gray-500" />
                <span>{profile.employeeId}</span>
              </div>
            )}
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default DispatcherProfile;