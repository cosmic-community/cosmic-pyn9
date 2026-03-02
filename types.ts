export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Feature extends CosmicObject {
  type: 'features';
  metadata: {
    description?: string;
    icon?: string;
    display_order?: number;
  };
}

export interface PricingTier extends CosmicObject {
  type: 'pricing-tiers';
  metadata: {
    price?: string;
    billing_period?: string;
    plan_features?: string;
    highlighted?: boolean;
    cta_label?: string;
    display_order?: number;
  };
}

export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    role?: string;
    bio?: string;
    headshot?: {
      url: string;
      imgix_url: string;
    };
    linkedin_url?: string;
  };
}

export interface BlogPost extends CosmicObject {
  type: 'blog-posts';
  metadata: {
    content?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    author?: TeamMember;
    published_date?: string;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    customer_name?: string;
    company?: string;
    quote?: string;
    avatar?: {
      url: string;
      imgix_url: string;
    };
    rating?: number;
  };
}