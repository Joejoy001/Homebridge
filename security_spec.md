# HOME BRIDGE Firestore Security Specification

## Data Invariants

1. **Public Catalog, Protected Writes**: `/properties/{propertyId}` stores public real estate listing metadata only (no visitor PII). Anyone can browse (`get`, `list`), but only authenticated users with verified emails (`request.auth.token.email_verified == true`) may create listings, and only the listing owner (`existing().ownerId == request.auth.uid`) may update or delete them.
2. **Strict Schema & Bounds**: Every create and update validates all 20 required fields, blocks shadow/ghost fields via `hasAll` + `hasOnly`, enforces `.size()` limits on every string and array, validates safe `https://` URLs on images and walkthrough video links, and checks positive realistic ranges on numeric fields.
3. **Immutable Ownership & Timestamps**: `ownerId` and `createdAt` cannot change on update. `createdAt` and `updatedAt` must equal `request.time`.
4. **No Raw Media Blobs**: Images and videos are stored solely as bounded HTTPS URLs (max 500 chars), never inline base64 strings.

## Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)

1. Unauthenticated `create` on `/properties/test_1`.
2. Unverified email (`email_verified: false`) `create` on `/properties/test_2`.
3. Identity spoofing: `create` with `ownerId` set to another user's UID.
4. Shadow field injection: `create` with extra field `isFeaturedAdmin: true`.
5. ID poisoning: `create` with document ID containing spaces or > 128 chars.
6. Client timestamp forgery: `create` with `createdAt` not equal to `request.time`.
7. Unsafe video URL: `create` with `walkthroughVideoUrl: "javascript:alert(1)"`.
8. Oversized string DoS: `create` with `tagline` longer than 220 characters.
9. Array flooding: `create` with `galleryUrls` containing 20 elements (max 8).
10. Invalid price: `create` with `price: -500000` or string `"85000000"`.
11. Cross-owner update/delete: User B attempting to modify or delete User A's listing.
12. Immutable field tampering: Owner attempting to change `ownerId` or `createdAt` on `update`.
