import UserList from "./components/UserList";
import { users } from "./data/users";

const App = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center p-6">
        <UserList users={users} />
    </div>
  );
};

export default App