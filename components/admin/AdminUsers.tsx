"use client";

import Fetcher from "@/lib/fetcher/swr-fetcher";
import {
  Users,
  ShieldCheck,
  UserRound,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
} from "lucide-react";
import useSWR from "swr";
import moment from "moment";
import FullScreenLoader from "../shared/FullScreenLoader";
import NoDataFound from "../shared/NoDataFound";

interface UserInterface {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  contactNo?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    pincode?: string;
  };
  createdAt: string;
}

const AdminUsers = () => {
  const { data, isLoading, error } = useSWR(["/auth/get-users", {}], Fetcher);
  console.log(data);

  const users: UserInterface[] = data?.users ?? [];

  const totalUsers = users.length;

  const getAddress = (address?: UserInterface["address"]) => {
    if (!address) return "Address not provided";

    return (
      [
        address.street,
        address.city,
        address.state,
        address.country,
        address.pincode,
      ]
        .filter(Boolean)
        .join(", ") || "Address not provided"
    );
  };

  if (isLoading) {
    return <FullScreenLoader size="medium" />;
  }

  if (error) {
    return (
      <NoDataFound
        title="Something went Wrong"
        description={error.message || "Unable to fetch users."}
      />
    );
  }

  return (
    <div className="mt-6 px-3 sm:px-4 lg:px-8 text-black">
      {/* Header */}
      <div className="border-b border-indigo-300">
        <h2 className="text-3xl font-bold p-4 text-gray-700">Users</h2>
      </div>

      {/* Empty State */}
      {users.length === 0 ? (
        <NoDataFound
          size="add-product"
          title="No Users Found"
          description="There are no registered users available."
        />
      ) : (
        /* User Cards - Desktop and Mobile */
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-6">
          {users.map((user) => (
            <div
              key={user._id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              {/* Card Header */}
              <div className="p-4 flex items-start justify-between gap-3 border-b border-gray-100">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-lg">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold text-gray-800 truncate">
                      {user.name}
                    </h3>

                    <p className="text-xs text-gray-500 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-4">
                {/* Email */}
                <div className="flex items-start gap-3">
                  <Mail size={17} className="text-gray-400 mt-0.5 shrink-0" />

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Email Address</p>
                    <p className="text-sm text-gray-700 break-all">
                      {user.email}
                    </p>
                  </div>
                </div>

                {/* Contact */}
                <div className="flex items-start gap-3">
                  <Phone size={17} className="text-gray-400 mt-0.5 shrink-0" />

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Contact Number</p>
                    <p className="text-sm text-gray-700">
                      {user.contactNo || "Not provided"}
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3">
                  <MapPin size={17} className="text-gray-400 mt-0.5 shrink-0" />

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Address</p>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {getAddress(user.address)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CalendarDays size={15} className="text-gray-400" />

                  <span className="text-xs text-gray-500">
                    Joined {moment(user.createdAt).format("DD MMM YYYY")}
                  </span>
                </div>

                <span className="text-xs text-gray-400">
                  ID: {user._id.slice(-6)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
