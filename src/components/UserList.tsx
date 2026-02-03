import { useMemo } from "react";
import type { PropsUserList } from "../types/types";
import { UserIcon } from "lucide-react";


const UserList = ({ users }: PropsUserList) => {

  const sortedUsers = useMemo(
    () => [...users].sort((a, b) => a.name.localeCompare(b.name)),
    [users]
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100 max-w-xl w-full">
      <h2 className="text-xl font-bold mb-4 text-slate-800 flex items-center justify-center gap-2">
        <UserIcon className="w-5 h-5 text-blue-600" />
        Lista de Usuarios
      </h2>
      <ol className="divide-y divide-slate-100">
        {
          sortedUsers.map((user, index) => (
            <li
              key={`${user.name}-${index}`}
              className="py-3 px-2 hover:bg-slate-50 transition-colors rounded-lg flex justify-between items-center group"
            >
              <span className="font-medium text-slate-700 group-hover:text-blue-600 transition-colors">
                {index + 1}. {user.name}
              </span>
              <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-full group-hover:text-blue-600">
                {user.age} años
              </span>
            </li>
          ))
        }
      </ol>
    </div>
  );
};

export default UserList;
