import Sidebar from "../components/Sidebar";
import StoreTable from "../components/StoreTable";

export default function ViewStores() {
  const stores = [
    { name: "Store A", email: "a@store.com", address: "123 St", rating: 4.5 },
    { name: "Store B", email: "b@store.com", address: "456 Ave", rating: 4.0 },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 p-6 flex-1 min-h-screen bg-gradient-to-br from-purple-900 to-black text-white">
        <StoreTable stores={stores} />
      </div>
    </div>
  );
}


