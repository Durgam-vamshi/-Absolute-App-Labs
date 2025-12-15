

import { useState } from "react";
import UserPanel from "./Userpanel";
import { usersList } from "../data/initialData";

const UserDashboard = () => {
  const [currentUserId, setCurrentUserId] = useState(usersList[0].id);

  return (
    <div className="min-h-screen bg-[#E3E3E3] p-4 md:p-8">
      <h1 className="text-2xl font-bold text-[#1B3C53] mb-6">
        User Dashboard
      </h1>

      <div className="rounded-lg p-4 mb-6 max-w-md">
        <label className="block text-sm font-medium text-[#456882] mb-2">
          Select User
        </label>

        <select
          value={currentUserId}
          onChange={(e) => setCurrentUserId(e.target.value)}
          className="w-full border border-[#456882] rounded px-3 py-2 focus:outline-none"
        >
          {usersList.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
      </div>

      <UserPanel userId={currentUserId} />
    </div>
  );
};

export default UserDashboard;

