"use client";

import { useEffect, useState } from "react";
import {
  Save,
  MapPin,
  Phone,
  UserRound,
  Mail,
  LoaderCircle,
} from "lucide-react";
import { toast } from "react-toastify";
import { updateUser } from "@/store/auth-slice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { catchError } from "@/lib/catch-error";
import httpRequest from "@/lib/http-request/axios-http-request";
import { AddressInterface } from "@/types/auth.types";

interface SettingsForm {
  contactNo: string;
  address: AddressInterface;
}

const initialForm: SettingsForm = {
  contactNo: "",
  address: {
    street: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
  },
};

const UserSettings = () => {
  const dispatch = useDispatch();

  const { user } = useSelector((state: RootState) => state.auth);

  const [formData, setFormData] = useState<SettingsForm>(initialForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        contactNo: user.contactNo || "",
        address: {
          street: user.address?.street || "",
          city: user.address?.city || "",
          state: user.address?.state || "",
          country: user.address?.country || "",
          pincode: user.address?.pincode || "",
        },
      });
    }
  }, [user]);

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      contactNo: e.target.value.replace(/\D/g, "").slice(0, 10),
    }));
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        [name]: value,
      },
    }));
  };

  const saveChanges = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        contactNo: formData.contactNo,
        address: formData.address,
      };

      const { data } = await httpRequest.put("/auth/profile", payload);

      if (data.success) {
        dispatch(updateUser(data.user));
        toast.success(data.message || "Profile updated successfully");
      }
    } catch (error) {
      catchError(error);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-100";

  const labelClass = "mb-2 block text-sm font-medium text-gray-700";

  return (
    <div className="space-y-6 px-4 py-6 text-gray-800 md:px-8">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your account details and contact information.
        </p>
      </div>

      <form onSubmit={saveChanges} className="space-y-6">
        {/* Account Information */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 md:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-gray-100 p-2.5">
              <UserRound size={20} />
            </div>

            <div>
              <h2 className="font-semibold">Account Information</h2>
              <p className="text-sm text-gray-500">
                Your registered account details.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Full Name</label>

              <div className="relative">
                <UserRound
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  value={user?.name || ""}
                  disabled
                  className={`${inputClass} cursor-not-allowed bg-gray-50 pl-10 text-gray-500`}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Email Address</label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  value={user?.email || ""}
                  disabled
                  className={`${inputClass} cursor-not-allowed bg-gray-50 pl-10 text-gray-500`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 md:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-gray-100 p-2.5">
              <Phone size={20} />
            </div>

            <div>
              <h2 className="font-semibold">Contact Information</h2>
              <p className="text-sm text-gray-500">
                Update your primary contact number.
              </p>
            </div>
          </div>

          <div className="max-w-md">
            <label className={labelClass}>Contact Number</label>

            <div className="relative">
              <Phone
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="tel"
                value={formData.contactNo}
                onChange={handleContactChange}
                placeholder="Enter 10-digit contact number"
                className={`${inputClass} pl-10`}
                pattern="[0-9]{10}"
                required
              />
            </div>
          </div>
        </section>

        {/* Address Information */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 md:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-gray-100 p-2.5">
              <MapPin size={20} />
            </div>

            <div>
              <h2 className="font-semibold">Address Information</h2>
              <p className="text-sm text-gray-500">
                Update your address details.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className={labelClass}>Street</label>
              <input
                name="street"
                value={formData.address.street}
                onChange={handleAddressChange}
                placeholder="Enter street"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>City</label>
              <input
                name="city"
                value={formData.address.city}
                onChange={handleAddressChange}
                placeholder="Enter city"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>State</label>
              <input
                name="state"
                value={formData.address.state}
                onChange={handleAddressChange}
                placeholder="Enter state"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Country</label>
              <input
                name="country"
                value={formData.address.country}
                onChange={handleAddressChange}
                placeholder="Enter country"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Pincode</label>
              <input
                name="pincode"
                type="text"
                inputMode="numeric"
                value={formData.address.pincode}
                onChange={handleAddressChange}
                placeholder="Enter pincode"
                className={inputClass}
                maxLength={6}
                pattern="[0-9]{6}"
                required
              />
            </div>
          </div>
        </section>

        {/* Save Changes */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading || !user}
            className="flex items-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <Save size={17} />
            )}

            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserSettings;
