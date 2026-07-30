export interface Gift {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  target_amount: number;
  category: string | null;
  created_at: string;
  name_es: string | null;
  description_es: string | null;
  category_es: string | null;
}

export interface Contribution {
  id: string;
  gift_id: string;
  contributor_name: string;
  contributor_email: string;
  amount: number;
  message: string | null;
  stripe_payment_intent_id: string | null;
  status: "pending" | "completed" | "failed";
  created_at: string;
  gift?: Gift;
}

export interface GiftWithProgress extends Gift {
  contributed_amount: number;
  percentage: number;
  remaining: number;
  is_complete: boolean;
}

export interface Guest {
  id: string;
  name: string;
  companions_count: number;
  created_at: string;
}

export interface RsvpConfirmation {
  id: string;
  guest_id: string;
  confirmed_names: string[];
  phone: string;
  confirmed_count: number;
  created_at: string;
}

export interface GuestWithConfirmation extends Guest {
  confirmation: RsvpConfirmation | null;
}
