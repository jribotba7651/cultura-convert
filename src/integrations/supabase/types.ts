export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      analytics_events: {
        Row: {
          created_at: string
          event_data: NonNullable<Json>
          event_name: string
          id: string
          session_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_data?: NonNullable<Json>
          event_name: string
          id?: string
          session_id?: string | null
        }
        Update: {
          created_at?: string
          event_data?: NonNullable<Json>
          event_name?: string
          id?: string
          session_id?: string | null
        }
        Relationships: []
      }
      analytics_page_views: {
        Row: {
          created_at: string
          device_type: string | null
          id: string
          landing_referrer: string | null
          path: string
          referrer: string | null
          session_id: string
          user_agent: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_type?: string | null
          id?: string
          landing_referrer?: string | null
          path: string
          referrer?: string | null
          session_id: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          created_at?: string
          device_type?: string | null
          id?: string
          landing_referrer?: string | null
          path?: string
          referrer?: string | null
          session_id?: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author_id: string | null
          category_en: string
          category_es: string
          content_en: string
          content_es: string
          content_json_en: Json | null
          content_json_es: Json | null
          cover_image: string | null
          created_at: string | null
          date: string | null
          excerpt_en: string | null
          excerpt_es: string | null
          featured: boolean | null
          id: string
          images: Json | null
          published: boolean | null
          slug: string
          tags: string[] | null
          title_en: string
          title_es: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          category_en: string
          category_es: string
          content_en: string
          content_es: string
          content_json_en?: Json | null
          content_json_es?: Json | null
          cover_image?: string | null
          created_at?: string | null
          date?: string | null
          excerpt_en?: string | null
          excerpt_es?: string | null
          featured?: boolean | null
          id?: string
          images?: Json | null
          published?: boolean | null
          slug: string
          tags?: string[] | null
          title_en: string
          title_es: string
          updated_at?: string | null
        }
        Update: {
          author_id?: string | null
          category_en?: string
          category_es?: string
          content_en?: string
          content_es?: string
          content_json_en?: Json | null
          content_json_es?: Json | null
          cover_image?: string | null
          created_at?: string | null
          date?: string | null
          excerpt_en?: string | null
          excerpt_es?: string | null
          featured?: boolean | null
          id?: string
          images?: Json | null
          published?: boolean | null
          slug?: string
          tags?: string[] | null
          title_en?: string
          title_es?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      book_waitlist: {
        Row: {
          book_slug: string
          created_at: string
          email: string
          id: string
          language: string
          source_component: string
          unsubscribed_at: string | null
        }
        ComputedFields: never
        Insert: {
          book_slug: string
          created_at?: string
          email: string
          id?: string
          language: string
          source_component: string
          unsubscribed_at?: string | null
        }
        Update: {
          book_slug?: string
          created_at?: string
          email?: string
          id?: string
          language?: string
          source_component?: string
          unsubscribed_at?: string | null
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          description: Json | null
          id: string
          image_url: string | null
          name: NonNullable<Json>
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: Json | null
          id?: string
          image_url?: string | null
          name: NonNullable<Json>
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: Json | null
          id?: string
          image_url?: string | null
          name?: NonNullable<Json>
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      consulting_leads: {
        Row: {
          company: string
          company_size: string | null
          created_at: string
          email: string
          id: string
          industry: string | null
          main_challenge: string | null
          name: string
          resource_downloaded: string | null
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company: string
          company_size?: string | null
          created_at?: string
          email: string
          id?: string
          industry?: string | null
          main_challenge?: string | null
          name: string
          resource_downloaded?: string | null
          role: string
          updated_at?: string
        }
        Update: {
          company?: string
          company_size?: string | null
          created_at?: string
          email?: string
          id?: string
          industry?: string | null
          main_challenge?: string | null
          name?: string
          resource_downloaded?: string | null
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      consulting_resources: {
        Row: {
          created_at: string | null
          created_by: string | null
          description_en: string
          description_es: string
          display_order: number | null
          download_count: number | null
          file_name: string
          file_path: string
          file_size_bytes: number
          id: string
          is_featured: boolean | null
          slug: string
          title_en: string
          title_es: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description_en: string
          description_es: string
          display_order?: number | null
          download_count?: number | null
          file_name: string
          file_path: string
          file_size_bytes: number
          id?: string
          is_featured?: boolean | null
          slug: string
          title_en: string
          title_es: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description_en?: string
          description_es?: string
          display_order?: number | null
          download_count?: number | null
          file_name?: string
          file_path?: string
          file_size_bytes?: number
          id?: string
          is_featured?: boolean | null
          slug?: string
          title_en?: string
          title_es?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      contact_inquiries: {
        Row: {
          budget: string | null
          created_at: string
          email: string
          id: string
          message: string
          name: string
          page: string | null
          project_type: string | null
          source: string | null
          timeline: string | null
        }
        ComputedFields: never
        Insert: {
          budget?: string | null
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          page?: string | null
          project_type?: string | null
          source?: string | null
          timeline?: string | null
        }
        Update: {
          budget?: string | null
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          page?: string | null
          project_type?: string | null
          source?: string | null
          timeline?: string | null
        }
        Relationships: []
      }
      email_queue: {
        Row: {
          attempts: number | null
          created_at: string
          email_type: string
          error_message: string | null
          id: string
          payload: Json | null
          provider: string | null
          recipient_email: string | null
          scheduled_for: string
          sent_at: string | null
          status: string
          subject: string | null
          waitlist_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number | null
          created_at?: string
          email_type: string
          error_message?: string | null
          id?: string
          payload?: Json | null
          provider?: string | null
          recipient_email?: string | null
          scheduled_for: string
          sent_at?: string | null
          status?: string
          subject?: string | null
          waitlist_id?: string | null
        }
        Update: {
          attempts?: number | null
          created_at?: string
          email_type?: string
          error_message?: string | null
          id?: string
          payload?: Json | null
          provider?: string | null
          recipient_email?: string | null
          scheduled_for?: string
          sent_at?: string | null
          status?: string
          subject?: string | null
          waitlist_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_queue_waitlist_id_fkey"
            columns: ["waitlist_id"]
            isOneToOne: false
            referencedRelation: "book_waitlist"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscriptions: {
        Row: {
          created_at: string
          email: string
          id: string
          interests: string[]
          is_active: boolean
          language: string
          name: string
          subscribed_at: string
          unsubscribed_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          interests?: string[]
          is_active?: boolean
          language?: string
          name: string
          subscribed_at?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          interests?: string[]
          is_active?: boolean
          language?: string
          name?: string
          subscribed_at?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      order_access_attempts: {
        Row: {
          attempt_count: number
          blocked_until: string | null
          first_attempt_at: string
          id: string
          ip_address: unknown
          last_attempt_at: string
          order_id: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          blocked_until?: string | null
          first_attempt_at?: string
          id?: string
          ip_address: unknown
          last_attempt_at?: string
          order_id: string
        }
        Update: {
          attempt_count?: number
          blocked_until?: string | null
          first_attempt_at?: string
          id?: string
          ip_address?: unknown
          last_attempt_at?: string
          order_id?: string
        }
        Relationships: []
      }
      order_access_logs: {
        Row: {
          access_method: string
          created_at: string
          error_message: string | null
          id: string
          ip_address: unknown
          order_id: string
          success: boolean
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          access_method: string
          created_at?: string
          error_message?: string | null
          id?: string
          ip_address?: unknown
          order_id: string
          success?: boolean
          user_agent?: string | null
        }
        Update: {
          access_method?: string
          created_at?: string
          error_message?: string | null
          id?: string
          ip_address?: unknown
          order_id?: string
          success?: boolean
          user_agent?: string | null
        }
        Relationships: []
      }
      order_access_tokens: {
        Row: {
          access_count: number
          created_at: string
          expires_at: string
          id: string
          is_active: boolean
          last_accessed_at: string | null
          order_id: string
          replaced_by: string | null
          token: string
        }
        ComputedFields: never
        Insert: {
          access_count?: number
          created_at?: string
          expires_at?: string
          id?: string
          is_active?: boolean
          last_accessed_at?: string | null
          order_id: string
          replaced_by?: string | null
          token: string
        }
        Update: {
          access_count?: number
          created_at?: string
          expires_at?: string
          id?: string
          is_active?: boolean
          last_accessed_at?: string | null
          order_id?: string
          replaced_by?: string | null
          token?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          created_at: string
          id: string
          order_id: string
          printify_line_item_id: string | null
          product_id: string
          quantity: number
          total_price_cents: number
          unit_price_cents: number
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          printify_line_item_id?: string | null
          product_id: string
          quantity?: number
          total_price_cents: number
          unit_price_cents: number
          variant_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          printify_line_item_id?: string | null
          product_id?: string
          quantity?: number
          total_price_cents?: number
          unit_price_cents?: number
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          billing_address: NonNullable<Json>
          created_at: string
          currency: string | null
          customer_email: string
          customer_name: string
          customer_phone: string | null
          has_manual_fulfillment: boolean
          id: string
          landing_referrer: string | null
          notes: string | null
          printify_order_id: string | null
          profile_id: string | null
          shipping_address: NonNullable<Json>
          shipping_amount_cents: number | null
          status: string
          stripe_payment_intent_id: string | null
          tax_amount_cents: number | null
          total_amount_cents: number
          tracking_number: string | null
          tracking_url: string | null
          updated_at: string
          user_id: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          billing_address: NonNullable<Json>
          created_at?: string
          currency?: string | null
          customer_email: string
          customer_name: string
          customer_phone?: string | null
          has_manual_fulfillment?: boolean
          id?: string
          landing_referrer?: string | null
          notes?: string | null
          printify_order_id?: string | null
          profile_id?: string | null
          shipping_address: NonNullable<Json>
          shipping_amount_cents?: number | null
          status?: string
          stripe_payment_intent_id?: string | null
          tax_amount_cents?: number | null
          total_amount_cents: number
          tracking_number?: string | null
          tracking_url?: string | null
          updated_at?: string
          user_id?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          billing_address?: NonNullable<Json>
          created_at?: string
          currency?: string | null
          customer_email?: string
          customer_name?: string
          customer_phone?: string | null
          has_manual_fulfillment?: boolean
          id?: string
          landing_referrer?: string | null
          notes?: string | null
          printify_order_id?: string | null
          profile_id?: string | null
          shipping_address?: NonNullable<Json>
          shipping_amount_cents?: number | null
          status?: string
          stripe_payment_intent_id?: string | null
          tax_amount_cents?: number | null
          total_amount_cents?: number
          tracking_number?: string | null
          tracking_url?: string | null
          updated_at?: string
          user_id?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: string | null
          compare_at_price_cents: number | null
          created_at: string
          description: Json | null
          id: string
          images: string[] | null
          is_active: boolean | null
          price_cents: number
          printify_data: Json | null
          printify_product_id: string | null
          stock_count: number | null
          tags: string[] | null
          title: NonNullable<Json>
          updated_at: string
          variants: Json | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          compare_at_price_cents?: number | null
          created_at?: string
          description?: Json | null
          id?: string
          images?: string[] | null
          is_active?: boolean | null
          price_cents: number
          printify_data?: Json | null
          printify_product_id?: string | null
          stock_count?: number | null
          tags?: string[] | null
          title: NonNullable<Json>
          updated_at?: string
          variants?: Json | null
        }
        Update: {
          category_id?: string | null
          compare_at_price_cents?: number | null
          created_at?: string
          description?: Json | null
          id?: string
          images?: string[] | null
          is_active?: boolean | null
          price_cents?: number
          printify_data?: Json | null
          printify_product_id?: string | null
          stock_count?: number | null
          tags?: string[] | null
          title?: NonNullable<Json>
          updated_at?: string
          variants?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          billing_address: Json | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          phone: string | null
          shipping_address: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          billing_address?: Json | null
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          phone?: string | null
          shipping_address?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          billing_address?: Json | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          shipping_address?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sample_downloads: {
        Row: {
          book_slug: string
          created_at: string
          download_token: string
          downloaded_at: string | null
          email: string
          expires_at: string
          id: string
          language: string
        }
        ComputedFields: never
        Insert: {
          book_slug: string
          created_at?: string
          download_token?: string
          downloaded_at?: string | null
          email: string
          expires_at?: string
          id?: string
          language: string
        }
        Update: {
          book_slug?: string
          created_at?: string
          download_token?: string
          downloaded_at?: string | null
          email?: string
          expires_at?: string
          id?: string
          language?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      products_public: {
        Row: {
          category_id: string | null
          compare_at_price_cents: number | null
          created_at: string | null
          description: Json | null
          id: string | null
          images: string[] | null
          is_active: boolean | null
          price_cents: number | null
          printify_product_id: string | null
          stock_count: number | null
          tags: string[] | null
          title: Json | null
          updated_at: string | null
          variants: Json | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          compare_at_price_cents?: number | null
          created_at?: string | null
          description?: Json | null
          id?: string | null
          images?: string[] | null
          is_active?: boolean | null
          price_cents?: number | null
          printify_product_id?: string | null
          stock_count?: number | null
          tags?: string[] | null
          title?: Json | null
          updated_at?: string | null
          variants?: Json | null
        }
        Update: {
          category_id?: string | null
          compare_at_price_cents?: number | null
          created_at?: string | null
          description?: Json | null
          id?: string | null
          images?: string[] | null
          is_active?: boolean | null
          price_cents?: number | null
          printify_product_id?: string | null
          stock_count?: number | null
          tags?: string[] | null
          title?: Json | null
          updated_at?: string | null
          variants?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      check_order_access_rate_limit: {
        Args: { p_ip_address: unknown; p_order_id: string }
        Returns: boolean
      }
      check_order_access_token: {
        Args: { order_uuid: string; token_value: string }
        Returns: boolean
      }
      generate_slug: { Args: { title: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_token_access_count: {
        Args: { p_order_id: string; p_token: string }
        Returns: undefined
      }
      log_order_access: {
        Args: {
          p_access_method: string
          p_error_message?: string
          p_ip_address?: unknown
          p_order_id: string
          p_success?: boolean
          p_user_agent?: string
        }
        Returns: undefined
      }
      record_order_access_attempt: {
        Args: { p_ip_address: unknown; p_order_id: string; p_success: boolean }
        Returns: undefined
      }
      rotate_order_access_token: {
        Args: { p_old_token: string; p_order_id: string }
        Returns: string
      }
      set_order_access_context: {
        Args: { p_order_id: string; p_token: string }
        Returns: undefined
      }
      validate_order_access_token: {
        Args: { p_order_id: string; p_token: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
