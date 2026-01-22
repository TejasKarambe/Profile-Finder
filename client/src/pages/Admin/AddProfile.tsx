import { useState } from "react";
import { ProfileService } from "../../services/profile.service";
import MapPicker from "../../components/map/MapPicker";
import { LatLngLiteral } from "leaflet";
import { required } from "../../utils/validators";

const AddProfile = () => {
  const [form, setForm] = useState({
    fullName: "",
    bio: "",
    street: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
    photoUrl: "",
  });

  const [location, setLocation] = useState<LatLngLiteral | null>(null);
  const [error, setError] = useState("");

  const validate = () => {
    if (!required(form.fullName)) return "Full name is required";
    if (!required(form.bio)) return "Bio is required";
    if (!required(form.street)) return "Street is required";
    if (!required(form.city)) return "City is required";
    if (!required(form.state)) return "State is required";
    if (!required(form.country)) return "Country is required";
    if (!required(form.postalCode)) return "Postal code is required";
    if (!required(form.photoUrl)) return "Photo is required";
    if (!location) return "Please select location on map";
    return "";
  };

  const submit = async () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    await ProfileService.create({
      ...form,
      latitude: location!.lat,
      longitude: location!.lng,
    });

    alert("Profile created successfully");
  };

  return (
    <div className="p-6 max-w-2xl space-y-4">
      <h2 className="text-xl font-bold">Add Profile</h2>

      {error && <p className="text-red-600">{error}</p>}

      <input className="border p-2 w-full" placeholder="Full Name *"
        onChange={(e) => setForm({ ...form, fullName: e.target.value })} />

      <input className="border p-2 w-full" placeholder="Bio *"
        onChange={(e) => setForm({ ...form, bio: e.target.value })} />

      <input className="border p-2 w-full" placeholder="Street *"
        onChange={(e) => setForm({ ...form, street: e.target.value })} />

      <input className="border p-2 w-full" placeholder="City *"
        onChange={(e) => setForm({ ...form, city: e.target.value })} />

      <input className="border p-2 w-full" placeholder="State *"
        onChange={(e) => setForm({ ...form, state: e.target.value })} />

      <input className="border p-2 w-full" placeholder="Country *"
        onChange={(e) => setForm({ ...form, country: e.target.value })} />

      <input className="border p-2 w-full" placeholder="Postal Code *"
        onChange={(e) => setForm({ ...form, postalCode: e.target.value })} />

      {/* Photo */}
      <input type="file" accept="image/*" required
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onloadend = () =>
            setForm({ ...form, photoUrl: reader.result as string });
          reader.readAsDataURL(file);
        }} />

      {/* Map Picker */}
      <div className="h-80 border rounded">
        <MapPicker location={location} onChange={setLocation} />
      </div>

      {location && (
        <p className="text-sm">
          📍 {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
        </p>
      )}

      <button className="bg-green-600 text-white px-4 py-2 rounded"
        onClick={submit}>
        Save Profile
      </button>
    </div>
  );
};

export default AddProfile;
