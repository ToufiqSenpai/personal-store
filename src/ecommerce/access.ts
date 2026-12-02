import type { Access } from 'payload'

// Every authenticated admin-panel user can manage products and variants.
// Add a `roles` field to Users if this needs to be more granular later.
export const isAdmin: Access = ({ req }) => Boolean(req.user)

// Public visitors can only read published documents. `_status` is injected by
// the draft versions that the ecommerce collections enable by default.
export const adminOrPublishedStatus: Access = ({ req }) => {
  if (req.user) {
    return true
  }

  return { _status: { equals: 'published' } }
}

export const publicAccess: Access = () => true
