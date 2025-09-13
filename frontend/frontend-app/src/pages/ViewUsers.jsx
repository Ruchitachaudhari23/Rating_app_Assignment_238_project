import Sidebar from "../components/Sidebar";
import UserTable from "../components/UserTable";

export default function ViewUsers() {
  const users = [
    { name: "John Doe", email: "john@example.com", address: "123 St", role: "user" },
    { name: "Admin Jane", email: "jane@example.com", address: "456 Ave", role: "admin" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 p-6 flex-1 min-h-screen bg-gradient-to-br from-purple-900 to-black text-white">
        <UserTable users={users} />
      </div>
    </div>
  );
}

