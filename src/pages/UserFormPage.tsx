import { Link } from "react-router-dom";
import UserForm from "../components/UserForm";
import { ArrowLeft } from "lucide-react";

const UserFormPage = () => {
  
  return (
    <div className="min-h-screen w-full p-6 flex items-center justify-center bg-linear-to-br from-blue-100 to-white">
      <div className="w-full max-w-2xl flex flex-col gap-6 sm:translate-x-18">

        <UserForm />
        <Link
          to="/"
          className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm shadow-sm hover:text-blue-600 hover:bg-gray-50 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </Link>

      </div>
    </div>
  );
};

export default UserFormPage;
