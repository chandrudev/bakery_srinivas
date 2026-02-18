/**
 * Role definitions & permission mappings.
 * Extend this file when new roles or permissions are added.
 */

const ROLES = Object.freeze({
  CUSTOMER: 'CUSTOMER',
  ADMIN: 'ADMIN',
  DELIVERY: 'DELIVERY',
});

/**
 * Maps each role to an array of allowed permissions.
 * Used by the authorize middleware.
 */
const ROLE_PERMISSIONS = Object.freeze({
  [ROLES.CUSTOMER]: [
    'view_own_orders',
    'place_order',
    'view_products',
    'view_own_profile',
    'update_own_profile',
  ],
  [ROLES.ADMIN]: [
    'view_all_orders',
    'manage_orders',
    'manage_products',
    'manage_users',
    'view_dashboard',
    'assign_delivery',
  ],
  [ROLES.DELIVERY]: [
    'view_assigned_orders',
    'update_delivery_status',
    'view_own_profile',
  ],
});

module.exports = { ROLES, ROLE_PERMISSIONS };

