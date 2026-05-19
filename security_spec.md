# Security Specification: 古蜀乐章 (Ancient Shu Melodies)

## Data Invariants
1. A User profile can only be created by the authenticated user with the matching UID.
2. Playlists can only be modified (update/delete) by their owner.
3. Favorites are private to the user who added them.
4. Song metadata is read-only for all authenticated users.

## The "Dirty Dozen" Payloads
1. Attempt to create a user profile for another UID.
2. Attempt to update another user's `archeologyLevel`.
3. Attempt to create a playlist with an `ownerId` that doesn't match the current user.
4. Attempt to update a playlist owned by another user.
5. Attempt to delete a playlist owned by another user.
6. Attempt to add a song to another user's favorites collection.
7. Attempt to read another user's private favorites list.
8. Attempt to modify (update/delete) a Song document.
9. Attempt to inject a massive string (1MB) as a playlist name.
10. Attempt to spoof the `createdAt` timestamp with a client-side date.
11. Attempt to update a playlist's `ownerId` to someone else.
12. Attempt to read all user profiles (blanket read).

## Firestore Rules Generation Strategy
- Use `isValidUser`, `isValidPlaylist`, `isValidFavorite` helpers.
- Use `affectedKeys().hasOnly()` for specific update actions.
- Default deny all.
