export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      clinics: {
        Row: {
          id: string;
          name: string;
          specialty: string;
          location: string;
          working_hours: string;
          pricing_info: string;
          lat: number | null;
          lng: number | null;
        };
        Insert: {
          id?: string;
          name: string;
          specialty: string;
          location: string;
          working_hours: string;
          pricing_info: string;
          lat?: number | null;
          lng?: number | null;
        };
        Update: {
          id?: string;
          name?: string;
          specialty?: string;
          location?: string;
          working_hours?: string;
          pricing_info?: string;
          lat?: number | null;
          lng?: number | null;
        };
        Relationships: [];
      };
      doctors: {
        Row: {
          id: string;
          clinic_id: string;
          name: string;
          specialty: string;
          availability_schedule: string;
        };
        Insert: {
          id?: string;
          clinic_id: string;
          name: string;
          specialty: string;
          availability_schedule: string;
        };
        Update: {
          id?: string;
          clinic_id?: string;
          name?: string;
          specialty?: string;
          availability_schedule?: string;
        };
        Relationships: [
          {
            foreignKeyName: "doctors_clinic_id_fkey";
            columns: ["clinic_id"];
            referencedRelation: "clinics";
            referencedColumns: ["id"];
          },
        ];
      };
      medicines: {
        Row: {
          id: string;
          clinic_id: string;
          medicine_name: string;
          is_available: boolean;
          usage_note: string;
        };
        Insert: {
          id?: string;
          clinic_id: string;
          medicine_name: string;
          is_available: boolean;
          usage_note: string;
        };
        Update: {
          id?: string;
          clinic_id?: string;
          medicine_name?: string;
          is_available?: boolean;
          usage_note?: string;
        };
        Relationships: [
          {
            foreignKeyName: "medicines_clinic_id_fkey";
            columns: ["clinic_id"];
            referencedRelation: "clinics";
            referencedColumns: ["id"];
          },
        ];
      };
      appointments: {
        Row: {
          id: string;
          tracking_id: string;
          patient_name: string;
          phone: string;
          age: number;
          gender: string;
          reason: string;
          clinic_id: string | null;
          doctor_id: string | null;
          appointment_time: string | null;
          status: string;
        };
        Insert: {
          id?: string;
          tracking_id: string;
          patient_name: string;
          phone: string;
          age: number;
          gender: string;
          reason: string;
          clinic_id?: string | null;
          doctor_id?: string | null;
          appointment_time?: string | null;
          status?: string;
        };
        Update: {
          id?: string;
          tracking_id?: string;
          patient_name?: string;
          phone?: string;
          age?: number;
          gender?: string;
          reason?: string;
          clinic_id?: string | null;
          doctor_id?: string | null;
          appointment_time?: string | null;
          status?: string;
        };
        Relationships: [];
      };
      hospitals: {
        Row: {
          id: string;
          name: string;
          address: string | null;
          phone_number: string | null;
          category: string | null;
          average_rating: number | null;
          total_reviews: number | null;
          lat: number;
          lng: number;
          website: string | null;
          timings: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          address?: string | null;
          phone_number?: string | null;
          category?: string | null;
          average_rating?: number | null;
          total_reviews?: number | null;
          lat: number;
          lng: number;
          website?: string | null;
          timings?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          address?: string | null;
          phone_number?: string | null;
          category?: string | null;
          average_rating?: number | null;
          total_reviews?: number | null;
          lat?: number;
          lng?: number;
          website?: string | null;
          timings?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

export type Clinic = Database["public"]["Tables"]["clinics"]["Row"];
export type Doctor = Database["public"]["Tables"]["doctors"]["Row"];
export type Medicine = Database["public"]["Tables"]["medicines"]["Row"];
export type Appointment = Database["public"]["Tables"]["appointments"]["Row"];
export type AppointmentInsert =
  Database["public"]["Tables"]["appointments"]["Insert"];
export type Hospital = Database["public"]["Tables"]["hospitals"]["Row"];
