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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      addresses: {
        Row: {
          address: string
          apartment: string | null
          city: string
          created_at: string
          id: string
          is_default: boolean
          label: string
          postal_code: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address: string
          apartment?: string | null
          city: string
          created_at?: string
          id?: string
          is_default?: boolean
          label?: string
          postal_code?: string
          user_id: string
        }
        Update: {
          address?: string
          apartment?: string | null
          city?: string
          created_at?: string
          id?: string
          is_default?: boolean
          label?: string
          postal_code?: string
          user_id?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          id: string
          name: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          slug: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      coupons: {
        Row: {
          active: boolean
          code: string
          created_at: string
          description: string
          discount_type: string
          ends_at: string | null
          id: string
          min_order: number
          starts_at: string | null
          usage_limit: number | null
          used_count: number
          value: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          description?: string
          discount_type: string
          ends_at?: string | null
          id?: string
          min_order?: number
          starts_at?: string | null
          usage_limit?: number | null
          used_count?: number
          value: number
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          description?: string
          discount_type?: string
          ends_at?: string | null
          id?: string
          min_order?: number
          starts_at?: string | null
          usage_limit?: number | null
          used_count?: number
          value?: number
        }
        Relationships: []
      }
      delivery_methods: {
        Row: {
          active: boolean
          description: string
          estimated_days: string
          free_above: number | null
          id: string
          is_pickup: boolean
          name: string
          price: number
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          description?: string
          estimated_days?: string
          free_above?: number | null
          id?: string
          is_pickup?: boolean
          name: string
          price?: number
          sort_order?: number
        }
        Update: {
          active?: boolean
          description?: string
          estimated_days?: string
          free_above?: number | null
          id?: string
          is_pickup?: boolean
          name?: string
          price?: number
          sort_order?: number
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string
          game_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          game_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          game_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      game_images: {
        Row: {
          alt: string
          game_id: string
          id: string
          sort_order: number
          url: string
        }
        ComputedFields: never
        Insert: {
          alt?: string
          game_id: string
          id?: string
          sort_order?: number
          url: string
        }
        Update: {
          alt?: string
          game_id?: string
          id?: string
          sort_order?: number
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_images_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      games: {
        Row: {
          category_id: string | null
          cover_image: string | null
          created_at: string
          description: string
          difficulty: number
          duration_minutes: number
          id: string
          is_bestseller: boolean
          is_featured: boolean
          is_new: boolean
          language: string
          low_stock_threshold: number
          max_players: number
          min_age: number
          min_players: number
          package_contents: string[]
          price: number
          sale_price: number | null
          seo_description: string | null
          seo_title: string | null
          short_description: string
          sku: string | null
          slug: string
          sort_order: number
          status: Database["public"]["Enums"]["game_status"]
          stock: number
          story_intro: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          cover_image?: string | null
          created_at?: string
          description?: string
          difficulty?: number
          duration_minutes?: number
          id?: string
          is_bestseller?: boolean
          is_featured?: boolean
          is_new?: boolean
          language?: string
          low_stock_threshold?: number
          max_players?: number
          min_age?: number
          min_players?: number
          package_contents?: string[]
          price: number
          sale_price?: number | null
          seo_description?: string | null
          seo_title?: string | null
          short_description?: string
          sku?: string | null
          slug: string
          sort_order?: number
          status?: Database["public"]["Enums"]["game_status"]
          stock?: number
          story_intro?: string
          title: string
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          cover_image?: string | null
          created_at?: string
          description?: string
          difficulty?: number
          duration_minutes?: number
          id?: string
          is_bestseller?: boolean
          is_featured?: boolean
          is_new?: boolean
          language?: string
          low_stock_threshold?: number
          max_players?: number
          min_age?: number
          min_players?: number
          package_contents?: string[]
          price?: number
          sale_price?: number | null
          seo_description?: string | null
          seo_title?: string | null
          short_description?: string
          sku?: string | null
          slug?: string
          sort_order?: number
          status?: Database["public"]["Enums"]["game_status"]
          stock?: number
          story_intro?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "games_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscribers: {
        Row: {
          consent: boolean
          created_at: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          consent?: boolean
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          consent?: boolean
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          game_id: string | null
          id: string
          line_total: number
          order_id: string
          quantity: number
          title: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          game_id?: string | null
          id?: string
          line_total: number
          order_id: string
          quantity: number
          title: string
          unit_price: number
        }
        Update: {
          game_id?: string | null
          id?: string
          line_total?: number
          order_id?: string
          quantity?: number
          title?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_status_history: {
        Row: {
          changed_by: string | null
          created_at: string
          id: string
          note: string | null
          order_id: string
          status: Database["public"]["Enums"]["order_status"]
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          created_at?: string
          id?: string
          note?: string | null
          order_id: string
          status: Database["public"]["Enums"]["order_status"]
        }
        Update: {
          changed_by?: string | null
          created_at?: string
          id?: string
          note?: string | null
          order_id?: string
          status?: Database["public"]["Enums"]["order_status"]
        }
        Relationships: [
          {
            foreignKeyName: "order_status_history_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          access_token: string
          address: string | null
          apartment: string | null
          city: string | null
          coupon_code: string | null
          created_at: string
          delivery_cost: number
          delivery_instructions: string | null
          delivery_method_id: string | null
          delivery_method_name: string
          discount: number
          email: string
          first_name: string
          id: string
          idempotency_key: string | null
          internal_notes: string | null
          last_name: string
          notes: string | null
          order_number: string
          payment_method: string
          payment_status: Database["public"]["Enums"]["payment_status"]
          phone: string
          postal_code: string | null
          promotion_name: string | null
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total: number
          tracking_number: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          access_token?: string
          address?: string | null
          apartment?: string | null
          city?: string | null
          coupon_code?: string | null
          created_at?: string
          delivery_cost?: number
          delivery_instructions?: string | null
          delivery_method_id?: string | null
          delivery_method_name: string
          discount?: number
          email: string
          first_name: string
          id?: string
          idempotency_key?: string | null
          internal_notes?: string | null
          last_name: string
          notes?: string | null
          order_number: string
          payment_method?: string
          payment_status?: Database["public"]["Enums"]["payment_status"]
          phone: string
          postal_code?: string | null
          promotion_name?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total: number
          tracking_number?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          access_token?: string
          address?: string | null
          apartment?: string | null
          city?: string | null
          coupon_code?: string | null
          created_at?: string
          delivery_cost?: number
          delivery_instructions?: string | null
          delivery_method_id?: string | null
          delivery_method_name?: string
          discount?: number
          email?: string
          first_name?: string
          id?: string
          idempotency_key?: string | null
          internal_notes?: string | null
          last_name?: string
          notes?: string | null
          order_number?: string
          payment_method?: string
          payment_status?: Database["public"]["Enums"]["payment_status"]
          phone?: string
          postal_code?: string | null
          promotion_name?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          subtotal?: number
          total?: number
          tracking_number?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_delivery_method_id_fkey"
            columns: ["delivery_method_id"]
            isOneToOne: false
            referencedRelation: "delivery_methods"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          first_name: string | null
          id: string
          last_name: string | null
          marketing_consent: boolean
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          first_name?: string | null
          id: string
          last_name?: string | null
          marketing_consent?: boolean
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          marketing_consent?: boolean
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      promotions: {
        Row: {
          active: boolean
          bundle_quantities: NonNullable<Json>
          buy_quantity: number
          created_at: string
          ends_at: string | null
          free_quantity: number
          game_ids: string[]
          id: string
          kind: string
          min_order: number
          name: string
          starts_at: string | null
          value: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          bundle_quantities?: NonNullable<Json>
          buy_quantity?: number
          created_at?: string
          ends_at?: string | null
          free_quantity?: number
          game_ids?: string[]
          id?: string
          kind: string
          min_order?: number
          name: string
          starts_at?: string | null
          value?: number
        }
        Update: {
          active?: boolean
          bundle_quantities?: NonNullable<Json>
          buy_quantity?: number
          created_at?: string
          ends_at?: string | null
          free_quantity?: number
          game_ids?: string[]
          id?: string
          kind?: string
          min_order?: number
          name?: string
          starts_at?: string | null
          value?: number
        }
        Relationships: []
      }
      reviews: {
        Row: {
          admin_reply: string | null
          approved: boolean
          author_name: string
          body: string
          created_at: string
          game_id: string
          has_spoilers: boolean
          id: string
          rating: number
          title: string
          user_id: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          admin_reply?: string | null
          approved?: boolean
          author_name: string
          body?: string
          created_at?: string
          game_id: string
          has_spoilers?: boolean
          id?: string
          rating: number
          title?: string
          user_id: string
          verified?: boolean
        }
        Update: {
          admin_reply?: string | null
          approved?: boolean
          author_name?: string
          body?: string
          created_at?: string
          game_id?: string
          has_spoilers?: boolean
          id?: string
          rating?: number
          title?: string
          user_id?: string
          verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "reviews_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      staff_invitations: {
        Row: {
          accepted_at: string | null
          email: string
          role: Database["public"]["Enums"]["app_role"]
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          email: string
          role: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          accepted_at?: string | null
          email?: string
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_coupon: {
        Args: { _code: string; _subtotal: number }
        Returns: Json
      }
      delete_game: { Args: { _id: string }; Returns: undefined }
      get_order_by_token: {
        Args: { _number: string; _token: string }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      is_store_staff: { Args: { _user_id: string }; Returns: boolean }
      place_order: {
        Args: {
          _coupon_code: string
          _customer: Json
          _delivery_method_id: string
          _idempotency_key: string
          _items: Json
        }
        Returns: Json
      }
      quote_order: {
        Args: {
          _coupon_code?: string
          _delivery_method_id?: string
          _items: Json
        }
        Returns: Json
      }
    }
    Enums: {
      app_role: "super_admin" | "store_manager" | "content_manager" | "customer"
      game_status:
        | "draft"
        | "published"
        | "coming_soon"
        | "out_of_stock"
        | "archived"
      order_status:
        | "pending"
        | "confirmed"
        | "processing"
        | "shipped"
        | "delivered"
        | "cancelled"
        | "returned"
      payment_status: "unpaid" | "paid" | "refunded"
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
      app_role: ["super_admin", "store_manager", "content_manager", "customer"],
      game_status: [
        "draft",
        "published",
        "coming_soon",
        "out_of_stock",
        "archived",
      ],
      order_status: [
        "pending",
        "confirmed",
        "processing",
        "shipped",
        "delivered",
        "cancelled",
        "returned",
      ],
      payment_status: ["unpaid", "paid", "refunded"],
    },
  },
} as const
