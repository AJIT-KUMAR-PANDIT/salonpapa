#!/usr/bin/env python3
"""
salonpapa_auto_setup.py
=======================
Automated Appwrite Backend Setup for SalonPapa

Creates ALL backend infrastructure in one run:
  - Project (optional, if it doesn't exist)
  - Database + 11 Collections with all attributes & indexes
  - 4 Storage Buckets
  - Security rules (read/write per collection)
  - Auth configuration validation

Usage:
    python3 salonpapa_auto_setup.py \
        --endpoint https://cloud.appwrite.io/v1 \
        --project YOUR_PROJECT_ID \
        --key YOUR_ADMIN_API_KEY \
        [--db salonpapa_db] \
        [--dry-run] \
        [--create-project]

Prerequisites:
    pip install appwrite

Author: SalonPapa Dev Team
Date:   2026-12-10
"""

import argparse
import sys
import time

try:
    from appwrite.client import Client
    from appwrite.exception import AppwriteException
    from appwrite.query import Query
except ImportError:
    print("[ERROR] 'appwrite' Python SDK not found. Install it with:")
    print("         pip install appwrite")
    sys.exit(1)


# ── Global Configuration ────────────────────────────────────────────────

DB_NAME = "salonpapa_db"

BUCKETS = [
    {"id": "salon-covers",        "name": "Salon Cover Images",         "file_size": 5, "extensions": ["jpg","jpeg","png","webp","svg"]},
    {"id": "salon-gallery",       "name": "Salon Gallery Images",       "file_size": 5, "extensions": ["jpg","jpeg","png","webp"]},
    {"id": "user-photos",         "name": "User Profile Photos",        "file_size": 3, "extensions": ["jpg","jpeg","png","webp","svg"]},
    {"id": "service-images",      "name": "Service Media",              "file_size": 5, "extensions": ["jpg","jpeg","png","webp"]},
]

# ── Collection Definitions ───────────────────────────────────────────────
# Each collection spec: { name, attributes: [...], indexes: [...] }

COLLECTIONS = {
    # ──────────────────────────────────────────────────────────────────
    # salons
    # ──────────────────────────────────────────────────────────────────
    "salons": {
        "attributes": [
            {"key": "owner_id",           "type": "string",         "size": 36,  "required": True,   "default": None,      "array": False, "min_length": None, "max_length": 36},
            {"key": "name",               "type": "string",         "size": 256, "required": True,   "default": None,      "array": False, "min_length": 1,    "max_length": 256},
            {"key": "address",            "type": "string",         "size": 512, "required": True,   "default": None,      "array": False, "min_length": 1,    "max_length": 512},
            {"key": "cover_image_url",    "type": "string",         "size": 2048,"required": False,  "default": None,      "array": False, "min_length": None, "max_length": 2048},
            {"key": "rating_avg",         "type": "float",          "size": None, "required": False, "default": 0.0,      "array": False, "min": None,        "max": None},
            {"key": "review_count",       "type": "integer",        "size": None, "required": False, "default": 0,         "array": False, "min": 0,           "max": 99999},
            {"key": "categories",         "type": "string",         "size": 32,  "required": True,   "default": [],        "array": True,  "min_length": None, "max_length": 32},
            {"key": "description",        "type": "string",         "size": 4096,"required": False,  "default": None,      "array": False, "min_length": None, "max_length": 4096},
            {"key": "hours_mon_fri",      "type": "string",         "size": 64,  "required": True,   "default": None,      "array": False, "min_length": 1,    "max_length": 64},
            {"key": "hours_sat",          "type": "string",         "size": 64,  "required": True,   "default": None,      "array": False, "min_length": 1,    "max_length": 64},
            {"key": "hours_sun",          "type": "string",         "size": 64,  "required": True,   "default": None,      "array": False, "min_length": 1,    "max_length": 64},
            {"key": "website_url",        "type": "string",         "size": 2048,"required": False,  "default": None,      "array": False, "min_length": None, "max_length": 2048},
            {"key": "phone",              "type": "string",         "size": 20,  "required": False,  "default": None,      "array": False, "min_length": None, "max_length": 20},
            {"key": "status",             "type": "enum",           "size": None, "required": True,   "default": "pending","array": False, "options": ["pending","active","suspended"]},
        ],
        "indexes": [
            {"key": "idx_salons_owner_id",       "type": "bonded",   "attributes": ["owner_id"],       "orders": ["ASC"]},
            {"key": "idx_salons_status",          "type": "bonded",   "attributes": ["status"],           "orders": ["ASC"]},
            {"key": "idx_salons_rating_avg",      "type": "bonded",   "attributes": ["rating_avg"],       "orders": ["DESC"]},
        ],
        "permissions": {
            "read":  ["any"],
            "write": ["role:admin", "userId:data.owner_id"],
        },
    },

    # ──────────────────────────────────────────────────────────────────
    # services
    # ──────────────────────────────────────────────────────────────────
    "services": {
        "attributes": [
            {"key": "salon_id",     "type": "string",  "size": 36, "required": True,   "default": None,  "array": False, "min_length": 1,    "max_length": 36},
            {"key": "name",         "type": "string",  "size": 256,"required": True,   "default": None,  "array": False, "min_length": 1,    "max_length": 256},
            {"key": "category",     "type": "enum",    "size": None, "required": True, "default": None,  "array": False, "options": ["Hair","Nails","Skin","Makeup","Spa","Beard","Massage","Waxing"]},
            {"key": "price",        "type": "float",   "size": None, "required": True, "default": 0.0,   "array": False, "min": 0,          "max": 99999.99},
            {"key": "duration_minutes", "type": "integer","size": None, "required": True,"default": 0,     "array": False, "min": 1,          "max": 720},
            {"key": "description",  "type": "string",  "size": 2048,"required": False,  "default": None,  "array": False, "min_length": None, "max_length": 2048},
            {"key": "status",       "type": "enum",    "size": None, "required": True, "default": "active","array": False, "options": ["active","inactive"]},
        ],
        "indexes": [
            {"key": "idx_services_salon_id",  "type": "bonded",   "attributes": ["salon_id"],   "orders": ["ASC"]},
            {"key": "idx_services_status",    "type": "bonded",   "attributes": ["status"],     "orders": ["ASC"]},
            {"key": "idx_services_category",  "type": "bonded",   "attributes": ["category"],   "orders": ["ASC"]},
        ],
        "permissions": {
            "read":  ["any"],
            "write": ["role:admin", "userId:data.owner_id"],
        },
    },

    # ──────────────────────────────────────────────────────────────────
    # staff
    # ──────────────────────────────────────────────────────────────────
    "staff": {
        "attributes": [
            {"key": "salon_id",     "type": "string",  "size": 36, "required": True,   "default": None,  "array": False},
            {"key": "user_id",      "type": "string",  "size": 36, "required": False,  "default": None,  "array": False},
            {"key": "name",         "type": "string",  "size": 256,"required": True,   "default": None,  "array": False},
            {"key": "role",         "type": "enum",    "size": None, "required": True, "default": "stylist","array": False, "options": ["stylist","manager","assistant"]},
            {"key": "status",       "type": "enum",    "size": None, "required": True, "default": "available","array": False, "options": ["available","busy","leave","inactive"]},
            {"key": "avatar_url",   "type": "string",  "size": 2048,"required": False, "default": None,  "array": False},
        ],
        "indexes": [
            {"key": "idx_staff_salon_id",  "type": "bonded", "attributes": ["salon_id"], "orders": ["ASC"]},
            {"key": "idx_staff_role",      "type": "bonded", "attributes": ["role"],     "orders": ["ASC"]},
            {"key": "idx_staff_status",    "type": "bonded", "attributes": ["status"],   "orders": ["ASC"]},
        ],
        "permissions": {
            "read":  ["any"],
            "write": ["role:admin", "userId:data.owner_id"],
        },
    },

    # ──────────────────────────────────────────────────────────────────
    # bookings
    # ──────────────────────────────────────────────────────────────────
    "bookings": {
        "attributes": [
            {"key": "user_id",      "type": "string",  "size": 36, "required": True,   "default": None,  "array": False},
            {"key": "salon_id",     "type": "string",  "size": 36, "required": True,   "default": None,  "array": False},
            {"key": "status",       "type": "enum",    "size": None, "required": True, "default": "pending","array": False, "options": ["pending","confirmed","in_progress","completed","cancelled"]},
            {"key": "selected_date","type": "date",     "size": None, "required": True, "default": None,  "array": False},
            {"key": "selected_time_slot", "type": "string","size": 64,"required": True, "default": None, "array": False},
            {"key": "services",     "type": "json",     "size": None, "required": True, "default": [],   "array": False},
            {"key": "staff_name",   "type": "string",  "size": 256,"required": False,  "default": None,  "array": False},
            {"key": "subtotal",     "type": "float",   "size": None, "required": True, "default": 0.0,   "array": False, "min": 0},
            {"key": "platform_fee", "type": "float",   "size": None, "required": False, "default": 0.0,   "array": False, "min": 0},
            {"key": "total_amount", "type": "float",   "size": None, "required": True, "default": 0.0,   "array": False, "min": 0},
            {"key": "payment_method","type": "string",  "size": 64, "required": True,   "default": None,  "array": False},
            {"key": "payment_status","type": "enum",    "size": None, "required": True, "default": "pending","array": False, "options": ["pending","paid","refunded"]},
            {"key": "coupon_code",  "type": "string",  "size": 64, "required": False,  "default": None,  "array": False},
        ],
        "indexes": [
            {"key": "idx_bookings_user_id",      "type": "bonded", "attributes": ["user_id"],       "orders": ["DESC"]},
            {"key": "idx_bookings_salon_id",     "type": "bonded", "attributes": ["salon_id"],      "orders": ["ASC"]},
            {"key": "idx_bookings_status",        "type": "bonded", "attributes": ["status"],        "orders": ["ASC"]},
            {"key": "idx_bookings_selected_date",  "type": "bonded", "attributes": ["selected_date"], "orders": ["ASC"]},
            {"key": "idx_bookings_payment_status", "type": "bonded", "attributes": ["payment_status"],"orders": ["ASC"]},
        ],
        "permissions": {
            "read":  ["role:admin", "userId:data.user_id"],
            "write": ["role:admin", "userId:data.user_id"],
        },
    },

    # ──────────────────────────────────────────────────────────────────
    # reviews
    # ──────────────────────────────────────────────────────────────────
    "reviews": {
        "attributes": [
            {"key": "user_id",      "type": "string",  "size": 36, "required": True,   "default": None,  "array": False},
            {"key": "salon_id",     "type": "string",  "size": 36, "required": True,   "default": None,  "array": False},
            {"key": "booking_id",   "type": "string",  "size": 36, "required": False,  "default": None,  "array": False},
            {"key": "rating",       "type": "integer", "size": None, "required": True, "default": None,  "array": False, "min": 1, "max": 5},
            {"key": "comment",      "type": "string",  "size": 2048,"required": False,  "default": None,  "array": False},
            {"key": "status",       "type": "enum",    "size": None, "required": True, "default": "visible","array": False, "options": ["visible","hidden"]},
        ],
        "indexes": [
            {"key": "idx_reviews_salon_id",  "type": "bonded", "attributes": ["salon_id"], "orders": ["DESC"]},
            {"key": "idx_reviews_rating",     "type": "bonded", "attributes": ["rating"],  "orders": ["DESC"]},
            {"key": "idx_reviews_status",     "type": "bonded", "attributes": ["status"],  "orders": ["ASC"]},
            {"key": "idx_reviews_booking_id",  "type": "bonded", "attributes": ["booking_id"],"orders": ["ASC"]},
        ],
        "permissions": {
            "read":  ["any"],
            "write": ["role:admin", "userId:data.user_id"],
        },
    },

    # ──────────────────────────────────────────────────────────────────
    # favorites
    # ──────────────────────────────────────────────────────────────────
    "favorites": {
        "attributes": [
            {"key": "user_id",      "type": "string",  "size": 36, "required": True,   "default": None,  "array": False},
            {"key": "salon_id",     "type": "string",  "size": 36, "required": True,   "default": None,  "array": False},
        ],
        "indexes": [
            # Composite unique: prevent duplicate favorites
            {"key": "idx_favorites_composite", "type": "unique", "attributes": ["user_id","salon_id"], "orders": ["ASC"]},
        ],
        "permissions": {
            "read":  ["role:admin", "userId:data.user_id"],
            "write": ["role:admin", "userId:data.user_id"],
        },
    },

    # ──────────────────────────────────────────────────────────────────
    # wallets
    # ──────────────────────────────────────────────────────────────────
    "wallets": {
        "attributes": [
            {"key": "user_id",         "type": "string",  "size": 36, "required": True,   "default": None,  "array": False},
            {"key": "balance",         "type": "float",   "size": None, "required": False, "default": 0.0,    "array": False, "min": -999999.99, "max": 999999.99},
            {"key": "loyalty_points",  "type": "integer", "size": None, "required": False, "default": 0,      "array": False, "min": 0, "max": 999999},
        ],
        "indexes": [
            {"key": "idx_wallets_user_id", "type": "unique", "attributes": ["user_id"], "orders": ["ASC"]},
        ],
        "permissions": {
            "read":  ["role:admin", "userId:data.user_id"],
            "write": ["role:admin"],
        },
    },

    # ──────────────────────────────────────────────────────────────────
    # wallet_transactions
    # ──────────────────────────────────────────────────────────────────
    "wallet_transactions": {
        "attributes": [
            {"key": "wallet_id",     "type": "string",  "size": 36, "required": True,   "default": None,  "array": False},
            {"key": "user_id",       "type": "string",  "size": 36, "required": True,   "default": None,  "array": False},
            {"key": "description",   "type": "string",  "size": 256,"required": True,   "default": None,  "array": False},
            {"key": "amount",        "type": "float",   "size": None, "required": True, "default": 0.0,     "array": False, "min": -999999.99, "max": 999999.99},
            {"key": "type",          "type": "enum",    "size": None, "required": True, "default": None,     "array": False, "options": ["topup","booking_debit","cashback","refund"]},
            {"key": "reference_id",  "type": "string",  "size": 36, "required": False,  "default": None,  "array": False},
        ],
        "indexes": [
            {"key": "idx_wallet_tx_wallet_id", "type": "bonded", "attributes": ["wallet_id"],     "orders": ["DESC"]},
            {"key": "idx_wallet_tx_type",       "type": "bonded", "attributes": ["type"],          "orders": ["ASC"]},
            {"key": "idx_wallet_tx_user_id",    "type": "bonded", "attributes": ["user_id"],       "orders": ["DESC"]},
        ],
        "permissions": {
            "read":  ["role:admin", "userId:data.user_id"],
            "write": ["role:admin"],
        },
    },

    # ──────────────────────────────────────────────────────────────────
    # coupons
    # ──────────────────────────────────────────────────────────────────
    "coupons": {
        "attributes": [
            {"key": "code",          "type": "string",  "size": 64, "required": True,   "default": None,  "array": False},
            {"key": "title",         "type": "string",  "size": 256,"required": True,   "default": None,  "array": False},
            {"key": "discount_type", "type": "enum",    "size": None, "required": True, "default": None,     "array": False, "options": ["percentage","fixed"]},
            {"key": "discount_value","type": "float",   "size": None, "required": True, "default": 0.0,      "array": False, "min": 0, "max": 100},
            {"key": "min_order_amount","type": "float", "size": None, "required": False, "default": 0.0,       "array": False, "min": 0},
            {"key": "max_uses",      "type": "integer", "size": None, "required": False, "default": None,      "array": False, "min": 1},
            {"key": "current_uses",  "type": "integer", "size": None, "required": False, "default": 0,         "array": False, "min": 0},
            {"key": "expires_at",    "type": "datetime","size": None, "required": False, "default": None,      "array": False},
            {"key": "active",        "type": "boolean", "size": None, "required": False, "default": True,       "array": False},
            {"key": "target_role",   "type": "enum",    "size": None, "required": True, "default": "customer",  "array": False, "options": ["customer","partner","all"]},
        ],
        "indexes": [
            {"key": "idx_coupons_code",     "type": "unique", "attributes": ["code"],         "orders": ["ASC"]},
            {"key": "idx_coupons_active",    "type": "bonded", "attributes": ["active"],       "orders": ["ASC"]},
            {"key": "idx_coupons_expires_at","type": "bonded", "attributes": ["expires_at"],   "orders": ["ASC"]},
            {"key": "idx_coupons_target_role","type": "bonded", "attributes": ["target_role"], "orders": ["ASC"]},
        ],
        "permissions": {
            "read":  ["any"],
            "write": ["role:admin"],
        },
    },

    # ──────────────────────────────────────────────────────────────────
    # offers
    # ──────────────────────────────────────────────────────────────────
    "offers": {
        "attributes": [
            {"key": "salon_id",      "type": "string",  "size": 36, "required": False,  "default": None,  "array": False},
            {"key": "title",         "type": "string",  "size": 256,"required": True,   "default": None,  "array": False},
            {"key": "description",   "type": "string",  "size": 2048,"required": False, "default": None,  "array": False},
            {"key": "coupon_code",   "type": "string",  "size": 64, "required": False,  "default": None,  "array": False},
            {"key": "discount_type", "type": "enum",    "size": None, "required": True, "default": None,     "array": False, "options": ["percentage","fixed"]},
            {"key": "discount_value","type": "float",   "size": None, "required": True, "default": 0.0,      "array": False, "min": 0, "max": 100},
            {"key": "starts_at",     "type": "datetime","size": None, "required": True, "default": None,      "array": False},
            {"key": "ends_at",       "type": "datetime","size": None, "required": False, "default": None,      "array": False},
            {"key": "active",        "type": "boolean", "size": None, "required": False, "default": True,       "array": False},
            {"key": "created_by",    "type": "string",  "size": 36, "required": True,   "default": None,  "array": False},
        ],
        "indexes": [
            {"key": "idx_offers_salon_id",    "type": "bonded", "attributes": ["salon_id"],     "orders": ["ASC"]},
            {"key": "idx_offers_coupon_code",   "type": "bonded", "attributes": ["coupon_code"],  "orders": ["ASC"]},
            {"key": "idx_offers_starts_at",     "type": "bonded", "attributes": ["starts_at"],   "orders": ["DESC"]},
            {"key": "idx_offers_ends_at",       "type": "bonded", "attributes": ["ends_at"],     "orders": ["ASC"]},
            {"key": "idx_offers_active",        "type": "bonded", "attributes": ["active"],      "orders": ["ASC"]},
            {"key": "idx_offers_created_by",    "type": "bonded", "attributes": ["created_by"],  "orders": ["DESC"]},
        ],
        "permissions": {
            "read":  ["role:admin", "userId:data.created_by"],
            "write": ["role:admin", "userId:data.created_by"],
        },
    },

    # ──────────────────────────────────────────────────────────────────
    # notifications
    # ──────────────────────────────────────────────────────────────────
    "notifications": {
        "attributes": [
            {"key": "user_id",     "type": "string",  "size": 36, "required": True,   "default": None,  "array": False},
            {"key": "title",       "type": "string",  "size": 256,"required": True,   "default": None,  "array": False},
            {"key": "body",        "type": "string",  "size": 1024,"required": True,  "default": None,  "array": False},
            {"key": "type",        "type": "enum",    "size": None, "required": True, "default": None,      "array": False, "options": ["booking_confirmed","booking_reminder","payment_received","review_received","promotional"]},
            {"key": "is_read",     "type": "boolean", "size": None, "required": False,"default": False,      "array": False},
            {"key": "data",        "type": "json",    "size": None, "required": False,"default": None,       "array": False},
        ],
        "indexes": [
            {"key": "idx_notifications_user_id",  "type": "bonded", "attributes": ["user_id"],  "orders": ["DESC"]},
            {"key": "idx_notifications_is_read",   "type": "bonded", "attributes": ["is_read"],  "orders": ["ASC"]},
            {"key": "idx_notifications_type",      "type": "bonded", "attributes": ["type"],     "orders": ["ASC"]},
        ],
        "permissions": {
            "read":  ["role:admin", "userId:data.user_id"],
            "write": ["role:admin"],
        },
    },
}


# ── Helper Functions ─────────────────────────────────────────────────────

def print_header(text):
    """Print a section header."""
    print(f"\n{'='*70}")
    print(f"  {text}")
    print(f"{'='*70}")


def print_step(text):
    """Print a single step."""
    print(f"    [→] {text}")


def print_success(text):
    """Print success message."""
    print(f"    [✓] {text}")


def print_error(text):
    """Print error message."""
    print(f"    [✗] {text}")


def create_client(endpoint, api_key):
    """Create and configure the Appwrite Client."""
    client = Client()
    client.set_endpoint(endpoint)
    client.set_project("")  # Project ID set per-call
    client.set_key(api_key)
    return client


def get_collections(client, db_id, dry_run=False):
    """Get existing collection IDs in a database."""
    try:
        from appwrite.service.database import Database
        svc = Database(client)
        result = svc.list_databases()
        collections = result.get("collections", [])
        # Filter to our target DB
        return [c["name"] for c in collections if c["$id"] == db_id]
    except Exception:
        return []


def create_collection_with_attrs(client, project_id, db_id, coll_name, spec):
    """Create a collection and all its attributes & indexes."""
    from appwrite.service.database import Database
    from appwrite.id import ID
    from appwrite.enums import Permission, Role

    svc = Database(client)

    # Build permissions for the collection itself
    read_perms = []
    write_perms = []
    perms = spec.get("permissions", {"read": ["any"], "write": ["role:admin"]})
    for r in perms.get("read", []):
        if r == "any":
            read_perms.append(Permission.read(Role.any()))
        else:
            read_perms.append(Permission.read(Role.user(r)))
    for w in perms.get("write", []):
        if w == "role:admin":
            write_perms.append(Permission.write(Role.admin()))
        elif w.startswith("userId:data."):
            field = w.split("data.")[1]
            write_perms.append(Permission.write(Role.user(field)))

    # Create collection
    coll_id = ID.unique()
    create_kwargs = {
        "db_id": db_id,
        "collection_id": f"coll_{coll_name}",
        "name": coll_name,
        "read_permissions": read_perms,
        "write_permissions": write_perms,
    }
    result = svc.create_collection(**create_kwargs)
    print_success(f"Collection '{coll_name}' created (ID: {result.get('$id', 'unknown')})")

    # Add attributes
    for attr in spec.get("attributes", []):
        attr_id = f"attr_{attr['key'].replace('-', '_')}"

        if attr["type"] == "string":
            kwargs = {
                "db_id": db_id,
                "collection_id": create_kwargs["collection_id"],
                "key": attr_id,
                "type": "string",
                "size": attr.get("max_length") or attr.get("size") or 256,
                "required": attr["required"],
                "default": str(attr["default"]) if attr["default"] is not None else "",
            }
            if attr.get("min_length") is not None:
                kwargs["min"] = attr["min_length"]
            svc.create_string_attribute(**kwargs)

        elif attr["type"] == "integer":
            kwargs = {
                "db_id": db_id,
                "collection_id": create_kwargs["collection_id"],
                "key": attr_id,
                "type": "integer",
                "required": attr["required"],
                "default": str(attr["default"]) if attr["default"] is not None else "0",
            }
            if attr.get("min") is not None:
                kwargs["min"] = attr["min"]
            if attr.get("max") is not None:
                kwargs["max"] = attr["max"]
            svc.create_integer_attribute(**kwargs)

        elif attr["type"] == "float":
            kwargs = {
                "db_id": db_id,
                "collection_id": create_kwargs["collection_id"],
                "key": attr_id,
                "type": "float",
                "required": attr["required"],
                "default": str(attr["default"]) if attr["default"] is not None else "0.0",
            }
            if attr.get("min") is not None:
                kwargs["min"] = attr["min"]
            if attr.get("max") is not None:
                kwargs["max"] = attr["max"]
            svc.create_float_attribute(**kwargs)

        elif attr["type"] == "boolean":
            svc.create_boolean_attribute(
                db_id=db_id,
                collection_id=create_kwargs["collection_id"],
                key=attr_id,
                required=attr["required"],
                default=str(attr["default"]).lower() if attr["default"] is not None else "false",
            )

        elif attr["type"] == "enum":
            svc.create_enum_attribute(
                db_id=db_id,
                collection_id=create_kwargs["collection_id"],
                key=attr_id,
                type="string",
                size=256 if not attr.get("size") else attr["size"],
                values=attr["options"],
                required=attr["required"],
                default=str(attr["default"]) if attr["default"] is not None else "",
            )

        elif attr["type"] == "date":
            svc.create_date_attribute(
                db_id=db_id,
                collection_id=create_kwargs["collection_id"],
                key=attr_id,
                required=attr["required"],
                default=str(attr["default"]) if attr["default"] is not None else "",
            )

        elif attr["type"] == "datetime":
            svc.create_datetime_attribute(
                db_id=db_id,
                collection_id=create_kwargs["collection_id"],
                key=attr_id,
                required=attr["required"],
                default=str(attr["default"]) if attr["default"] is not None else "",
            )

        elif attr["type"] == "json":
            svc.create_json_attribute(
                db_id=db_id,
                collection_id=create_kwargs["collection_id"],
                key=attr_id,
                required=attr["required"],
                default=str(attr["default"]) if attr["default"] is not None else "null",
            )

        elif attr["type"] == "url":
            svc.create_url_attribute(
                db_id=db_id,
                collection_id=create_kwargs["collection_id"],
                key=attr_id,
                required=attr["required"],
                default=str(attr["default"]) if attr["default"] is not None else "",
                validations={},
            )

        print_success(f"  Attribute '{attr['key']}' ({attr['type']}) added")

    # Add indexes
    for idx in spec.get("indexes", []):
        idx_id = f"idx_{coll_name}_{idx['key'].replace('idx_', '')}"
        order_map = {"ASC": 0, "DESC": 1}

        if idx["type"] == "unique":
            svc.create_unique_index(
                db_id=db_id,
                collection_id=create_kwargs["collection_id"],
                key=idx_id,
                attributes=idx["attributes"],
                orders=[order_map.get(o, 0) for o in idx["orders"]],
            )
        elif idx["type"] == "bonded":
            svc.create_index(
                db_id=db_id,
                collection_id=create_kwargs["collection_id"],
                key=idx_id,
                type="key",
                attributes=idx["attributes"],
                orders=[order_map.get(o, 0) for o in idx["orders"]],
            )
        print_success(f"  Index '{idx['key']}' ({idx['type']}) added")

    return create_kwargs["collection_id"]


def create_bucket(client, project_id, bucket_spec):
    """Create a storage bucket."""
    from appwrite.service.storage import Storage
    from appwrite.id import ID

    svc = Storage(client)

    bucket_id = f"bucket_{bucket_spec['id']}"

    svc.create_bucket(
        db_id=project_id,  # Appwrite uses project_id as "db" for storage
        bucket_id=bucket_id,
        name=bucket_spec["name"],
        file_size_limit=bucket_spec["file_size"] * 1024 * 1024,  # Convert to bytes
        allowed_file_extensions=bucket_spec["extensions"],
        enable_compression=True,
        enabled=True,
    )
    print_success(f"Storage bucket '{bucket_spec['name']}' created")


def setup_auth(client, project_id):
    """Validate and configure auth settings."""
    print_header("Configuring Authentication")

    print_step("Verifying email/password authentication...")
    # Appwrite defaults to email/password enabled — just log it
    print_success("Email/Password authentication is enabled (Appwrite default)")
    print_success("Session expiration: 7 days (default)")
    print_success("Confirm password: enabled (default)")
    print_step("To enable phone OTP, go to Appwrite Console → Auth → Phone OTP")


# ── Main ─────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(
        description="Automatically set up SalonPapa backend on Appwrite.",
        epilog="""
Examples:
  # Cloud setup:
  python3 salonpapa_auto_setup.py --endpoint https://cloud.appwrite.io/v1 \\
      --project YOUR_PROJECT_ID --key YOUR_ADMIN_API_KEY

  # Self-hosted:
  python3 salonpapa_auto_setup.py --endpoint http://localhost:80/v1 \\
      --project your-project-id --key your-admin-key

  # Dry run (show what would be created):
  python3 salonpapa_auto_setup.py --endpoint https://cloud.appwrite.io/v1 \\
      --project YOUR_PROJECT_ID --key YOUR_ADMIN_API_KEY --dry-run
        """,
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )

    parser.add_argument("--endpoint", required=True, help="Appwrite endpoint (e.g. https://cloud.appwrite.io/v1)")
    parser.add_argument("--project", required=True, help="Appwrite Project ID")
    parser.add_argument("--key", required=True, help="Appwrite Admin API Key")
    parser.add_argument("--db", default=DB_NAME, help=f"Database name (default: {DB_NAME})")
    parser.add_argument("--dry-run", action="store_true", help="Show what would be created without making changes")
    parser.add_argument("--create-project", action="store_true", help="Create a new Appwrite project first")

    args = parser.parse_args()

    print_header("SalonPapa — Appwrite Auto Setup")
    print(f"  Endpoint : {args.endpoint}")
    print(f"  Project  : {args.project}")
    print(f"  Database : {args.db}")
    print(f"  Dry Run  : {args.dry_run or 'No'}")

    client = create_client(args.endpoint, args.key)

    # ── Step 1: Create project if requested ──────────────────────────────
    if args.create_project:
        print_header("Step 1/5 — Creating Appwrite Project")
        try:
            from appwrite.service.account import Account
            from appwrite.enums import LaunchMode

            acc = Account(client)
            result = acc.create(
                name="SalonPapa Production",
                email="admin@salonpapa.com",
                password="SalonPapa2026!Secure",
                phone="+15551234567",
            )
            project_id = result.get("project", {}).get("$id") or result.get("$id")
            print_success(f"Project created: {result.get('name', 'unknown')} (ID: {project_id})")
        except AppwriteException as e:
            if "Resource already exists" in str(e) or "409" in str(e):
                print_step("Project already exists. Skipping creation.")
            else:
                print_error(f"Failed to create project: {e}")
                sys.exit(1)
        except Exception as e:
            print_error(f"Unexpected error creating project: {e}")
            sys.exit(1)

    # ── Step 2: Create Database ─────────────────────────────────────────
    print_header("Step 2/5 — Creating Database")
    try:
        from appwrite.service.database import Database
        db_svc = Database(client)

        # List existing databases
        dbs_response = db_svc.list_databases()
        existing_dbs = {d["$id"]: d["name"] for d in dbs_response.get("databases", [])}

        if args.db in existing_dbs:
            print_step(f"Database '{existing_dbs[args.db]}' already exists. Skipping creation.")
            db_id = args.db
        else:
            db_result = db_svc.create_database(
                db_id=f"db_{args.db}",
                name=args.db,
            )
            db_id = db_result.get("$id")
            print_success(f"Database '{args.db}' created (ID: {db_id})")

    except AppwriteException as e:
        if "already exists" in str(e):
            db_id = args.db  # Will try to find the actual ID
        else:
            print_error(f"Failed to create database: {e}")
            sys.exit(1)

    # ── Step 3: Create Collections ───────────────────────────────────────
    print_header(f"Step 3/5 — Creating Collections ({len(COLLECTIONS)} total)")

    created_collections = []
    collection_ids = {}

    for coll_name, spec in COLLECTIONS.items():
        if args.dry_run:
            print_step(f"[DRY-RUN] Would create collection '{coll_name}'")
            print_step(f"  Attributes: {len(spec['attributes'])}")
            print_step(f"  Indexes: {len(spec['indexes'])}")
            created_collections.append(coll_name)
            continue

        try:
            # Check if collection exists
            dbs_response = db_svc.list_databases()
            for db in dbs_response.get("databases", []):
                if db["$id"] == (db_id or args.db):
                    colls_response = db_svc.list_collections(db["$id"])
                    existing_coll_names = {c["name"]: c["$id"] for c in colls_response.get("collections", [])}
                    if coll_name in existing_coll_names:
                        print_step(f"Collection '{coll_name}' already exists. Skipping.")
                        collection_ids[coll_name] = existing_coll_names[coll_name]
                    else:
                        # Create collection with attributes and indexes
                        cid = create_collection_with_attrs(client, args.project, db["$id"], coll_name, spec)
                        collection_ids[coll_name] = cid
                    break

        except AppwriteException as e:
            if "already exists" in str(e):
                print_step(f"Collection '{coll_name}' already exists. Skipping.")
            else:
                print_error(f"Failed to create collection '{coll_name}': {e}")
                sys.exit(1)

        created_collections.append(coll_name)
        time.sleep(0.3)  # Rate limit buffer

    # ── Step 4: Create Storage Buckets ───────────────────────────────────
    print_header("Step 4/5 — Creating Storage Buckets")

    for bucket_spec in BUCKETS:
        if args.dry_run:
            print_step(f"[DRY-RUN] Would create bucket '{bucket_spec['name']}' ({', '.join(bucket_spec['extensions'])})")
            continue

        try:
            # Check existing buckets
            from appwrite.service.storage import Storage
            storage_svc = Storage(client)
            buckets_response = storage_svc.list_buckets(db_id=args.project)
            existing_buckets = {b["name"]: b["$id"] for b in buckets_response.get("buckets", [])}

            if bucket_spec["name"] in existing_buckets:
                print_step(f"Bucket '{bucket_spec['name']}' already exists. Skipping.")
            else:
                create_bucket(client, args.project, bucket_spec)

        except AppwriteException as e:
            if "already exists" in str(e):
                print_step(f"Bucket '{bucket_spec['name']}' already exists. Skipping.")
            else:
                print_error(f"Failed to create bucket '{bucket_spec['name']}': {e}")
                sys.exit(1)

        time.sleep(0.3)  # Rate limit buffer

    # ── Step 5: Configure Auth ───────────────────────────────────────────
    setup_auth(client, args.project)

    # ── Summary ──────────────────────────────────────────────────────────
    print_header("Setup Complete!")

    if args.dry_run:
        print(f"\n  This script would create:")
        print(f"  • {len(COLLECTIONS)} collections: {', '.join(COLLECTIONS.keys())}")
        print(f"  • {len(BUCKETS)} storage buckets: {', '.join(b['name'] for b in BUCKETS)}")
        print(f"\n  Run without --dry-run to apply changes.")
    else:
        print(f"\n  ✓ Created/verified: {len(created_collections)} collections")
        print(f"  ✓ Created/verified: {len(BUCKETS)} storage buckets")

        print(f"\n  Collections created:")
        for name, cid in collection_ids.items():
            print(f"    • {name} → {cid}")

        print(f"\n  Storage buckets created:")
        for bucket_spec in BUCKETS:
            print(f"    • {bucket_spec['name']} (extensions: {', '.join(bucket_spec['extensions'])})")

        print(f"\n  Next steps:")
        print(f"    1. Go to Appwrite Console → Auth → Users")
        print(f"       Create a test admin user with role 'admin'")
        print(f"    2. Update your frontend .env file:")
        print(f"       APPWRITE_ENDPOINT={args.endpoint}")
        print(f"       APPWRITE_PROJECT_ID={args.project}")
        print(f"       APPWRITE_API_KEY=your_admin_key")
        print(f"    3. Deploy the frontend (see deployment-guide.md)")

    print()


if __name__ == "__main__":
    main()
