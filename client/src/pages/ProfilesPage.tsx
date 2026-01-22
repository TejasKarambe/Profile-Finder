import { useEffect, useState } from "react";
import type { Profile } from "../types/profile";
import { ProfileService } from "../services/profile.service";
import MapView from "../components/map/MapView";

const ProfilesPage = () => {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [selected, setSelected] = useState<Profile | null>(null);

  useEffect(() => {
    ProfileService.getPaged({ pageNumber: 1, pageSize: 10 })
      .then((res) => setProfiles(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Profiles</h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th>Name</th>
            <th>Bio</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {profiles.map((p) => (
            <tr key={p.id} className="border-t">
              <td>{p.fullName}</td>
              <td>{p.bio}</td>
              <td>{p.address}</td>
              <td>
                <button
                  onClick={() => setSelected(p)}
                  className="text-blue-600"
                >
                  👁 View Map
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Map Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex">
          <div className="bg-white w-3/4 h-3/4 m-auto p-4 rounded">
            <button
              className="mb-2 text-red-600"
              onClick={() => setSelected(null)}
            >
              Close
            </button>
            <MapView profiles={[selected]} selectedProfile={selected} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilesPage;
