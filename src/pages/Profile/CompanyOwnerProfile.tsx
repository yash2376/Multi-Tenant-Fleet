import { useEffect, useState } from 'react';
import { User, Mail, Phone, MapPin, Building2, CreditCard, Save } from 'lucide-react';
import { getUser } from '../../utils/auth';
import type { CompanyProfileApiResponse, UpdateCompanyProfilePayload } from '../../type/user';
import { GetCompanyData, UpdateCompanyProfile } from '../../dataAccess/editProfileDAL';
import { toast } from 'react-toastify';

const CompanyOwnerProfile = () => {
  const user = getUser();
  const companyId = user?.companyId;
  const ownerUserId = user?.userId;
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    ownerName: 'John Doe',
    email: user?.email ?? 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main Street, City, State 12345',
    companyName: 'ABC Logistics',
    businessAddress: 'Industrial Area, Block B',
    taxId: 'TAX-123456789',
  });

  useEffect(() => {
    if (!companyId) return;

    const fetchCompany = async () => {
      try {
        const data: CompanyProfileApiResponse = await GetCompanyData(companyId);
        setProfile({
          ownerName: data.ownerName,
          email: data.ownerEmail,
          phone: data.phoneNumber ?? '',
          address: data.businessAddress ?? '',
          companyName: data.companyName,
          businessAddress: data.businessAddress ?? '',
          taxId: data.taxId ?? '',
        });
      } catch (error) {
        console.error('Failed to fetch company profile', error);
      }
    };

    fetchCompany();
  }, [companyId]);

  const handleChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
      if (!companyId) return;

      const payload: UpdateCompanyProfilePayload = {
          companyId: companyId,
          ownerUserId : ownerUserId ?? 0,
          ownerName: profile.ownerName,
          ownerEmail: profile.email,          
          phoneNumber: profile.phone,
          companyName: profile.companyName,
          businessAddress: profile.businessAddress,
          taxId: profile.taxId,
      };
      try {
        const result = await UpdateCompanyProfile(payload);
        toast.success(result.data.message || "Company profile updated successfully");
        setIsEditing(false);
      } catch (error) {
        toast.error("Failed to update company profile");
      }
  };

  return (
    <div className="mx-auto space-y-6">
      <div className="flex items-center justify-between lg:justify-start lg:space-x-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Company Profile</h1>
          <p className="text-gray-600">Manage your company information</p>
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
            <Building2 className="w-10 h-10 text-teal-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">{profile.companyName}</h2>
            <p className="text-sm text-gray-600">Company Owner</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Owner Name</label>
            {isEditing ? (
              <input
                value={profile.ownerName}
                onChange={(e) => handleChange('ownerName', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-gray-500" />
                <span>{profile.ownerName}</span>
              </div>
            )}
          </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                {isEditing ? (
                    <input
                    value={profile.email}
                    readOnly
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                    />
                ) : (
                    <div className="flex items-center space-x-2">
                    <Mail className="w-5 h-5 text-gray-500" />
                    <span>{profile.email}</span>
                    </div>
                )}
            </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            {isEditing ? (
              <input
                value={profile.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-gray-500" />
                <span>{profile.phone}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
            {isEditing ? (
              <input
                value={profile.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2">
                <Building2 className="w-5 h-5 text-gray-500" />
                <span>{profile.companyName}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Business Address</label>
            {isEditing ? (
              <input
                value={profile.businessAddress}
                onChange={(e) => handleChange('businessAddress', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-gray-500" />
                <span>{profile.businessAddress}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tax ID / Business Number</label>
            {isEditing ? (
              <input
                value={profile.taxId}
                onChange={(e) => handleChange('taxId', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            ) : (
              <div className="flex items-center space-x-2">
                <CreditCard className="w-5 h-5 text-gray-500" />
                <span>{profile.taxId}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyOwnerProfile;