import { Link } from "react-router-dom";
import UserList from "../components/UserList";
import { users } from "../data/users";
import { ArrowLeft } from "lucide-react";

const UsersListPage = () => {
  return (
    <div className="min-h-screen w-full p-6 flex items-center justify-center bg-linear-to-br from-blue-100">
      <div className="flex flex-col items-start gap-6 w-full max-w-xl">
        <UserList users={users} />
        <Link
          to="/"
          className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm shadow-sm hover:text-blue-600 transition"
        >
          <ArrowLeft className="inline w-4 h-4 mr-2" />
          Volver
        </Link>
      </div>
    </div>
  );
};

export default UsersListPage;
