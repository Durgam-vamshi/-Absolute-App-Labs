
import { isAuthenticated } from "../utils/auth";

const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#E3E3E3] p-4">
        <div className="bg-white rounded-lg  p-6 text-center">
          <h3 className="text-lg font-semibold text-[#1B3C53] mb-2">
            Please login first
          </h3>
          <p className="text-sm text-[#456882]">
            You must be authenticated to access this page.
          </p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
