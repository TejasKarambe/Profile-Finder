const AdminHome = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-lg font-semibold">Profiles</h3>
          <p className="text-3xl font-bold mt-2">—</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-lg font-semibold">Active Profiles</h3>
          <p className="text-3xl font-bold mt-2">—</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-lg font-semibold">Inactive Profiles</h3>
          <p className="text-3xl font-bold mt-2">—</p>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
