import { useEffect, useState } from "react";
import { ProfileService } from "../../services/profile.service";
import { useNavigate } from "react-router";

const ManageProfiles = () => {
  const [profiles, setProfiles] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    ProfileService.getAdminPaged({ pageNumber: 1, pageSize: 10 })
      .then((res) => setProfiles(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Manage Profiles</h2>

      <table className="w-full border">
        <thead>
          <tr>
            <th>Name</th>
            <th>Active</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {profiles.map((p) => (
            <tr key={p.id}>
              <td>{p.fullName}</td>
              <td>
                <input type="checkbox" checked={p.isActive} />
              </td>
              <td className="space-x-2">
                <button onClick={() => navigate(`/admin/profiles/edit/${p.id}`)}>✏️</button>
                <button onClick={() => navigate(`/profiles`)}>👁</button>
                <button onClick={() => ProfileService.delete(p.id)}>🗑</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageProfiles;
