export type ChatRole = "user" | "assistant";

export interface RecommendedClinic {
  id: string;
  name: string;
  specialty: string;
  location: string;
  working_hours?: string;
  pricing_info?: string;
  lat?: number | null;
  lng?: number | null;
}

export interface RecommendedHospital {
  id: string;
  name: string;
  category?: string | null;
  address?: string | null;
  average_rating?: number | null;
  phone_number?: string | null;
  lat?: number | null;
  lng?: number | null;
}

export interface ChatMessage {
  role: ChatRole;
  content: string;
  recommendedClinics?: RecommendedClinic[];
  recommendedHospitals?: RecommendedHospital[];
}

export interface HealthProfile {
  name?: string;
  phone?: string;
  age?: number;
  gender?: string;
  chronicDiseases?: string;
  location?: string;
  otherDetails?: string;
}

export interface ChatRequestBody {
  messages: ChatMessage[];
  clinicContext?: string;
  healthProfile?: HealthProfile;
  mode?: "general" | "medical";
  lang?: string;
}

export interface ChatResponseBody {
  reply: string;
  recommendedClinics?: RecommendedClinic[];
  recommendedHospitals?: RecommendedHospital[];
}
