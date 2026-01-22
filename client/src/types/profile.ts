export interface Profile {
  id: number;
  fullName: string;
  bio: string;
  photoUrl?: string | null;
  latitude: number;
  longitude: number;
  address: string;
  isActive: boolean;
}

export interface ProfilePayload {
  fullName: string;
  bio: string;
  photoUrl?: string;
  latitude: number;
  longitude: number;
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
}
