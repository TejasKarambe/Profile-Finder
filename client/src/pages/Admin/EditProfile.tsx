import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { ProfileService } from "../../services/profile.service";
import MapPicker from "../../components/map/MapPicker";
import { LatLngLiteral } from "leaflet";
import { required } from "../../utils/validators";

const EditProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState<any>(null);
  const [location, setLocation] = useState<LatLngLiteral | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    ProfileService.getById(Number(id)).then((profile) => {
      setForm(profile);
      setLocation({
        lat: profile.latitude,
        lng: profile.longitude,
      });
    });
  }, [id]);

  const validate = () => {
    if (!required(form.fullName)) return "Full name required";
    if (!required(form.bio)) return "Bio required";
    if (!required(form.street)) return "Street required";
    if (!required(form.city)) return "City required";
    if (!required(form.state)) return "State required";
    if (!required(form.country)) return "Country required";
    if (!required(form.postalCode)) return "Postal code required";
    if (!location) return "Location required";
    return "";
  };

  const submit = async () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    await ProfileService.update(Number(id), {
      ...form,
      latitude: location!.lat,
      longitude: location!.lng,
    });

    alert("Profile updated");
    navigate("/admin/profiles");
  };

  if (!form) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-2xl space-y-4">
      <h2 className="text-xl font-bold">Edit Profile</h2>

      {error && <p className="text-red-600">{error}</p>}

      {[
        "fullName",
        "bio",
        "street",
        "city",
        "state",
        "country",
        "postalCode",
      ].map((field) => (
        <input
          key={field}
          className="border p-2 w-full"
          value={form[field]}
          placeholder={`${field} *`}
          onChange={(e) =>
            setForm({ ...form, [field]: e.target.value })
          }
        />
      ))}

      <div className="h-80 border rounded">
        <MapPicker location={location} onChange={setLocation} />
      </div>

      {location && (
        <p className="text-sm">
          📍 {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
        </p>
      )}

      <button
        onClick={submit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Update Profile
      </button>
    </div>
  );
};

export default EditProfile;
