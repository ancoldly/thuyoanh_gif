// null (never undefined) when unset, so a signed-out visitor can never match the owner.
export const OWNER_EMAIL = import.meta.env.VITE_OWNER_EMAIL?.trim() || null;

export const isOwnerUser = (user) => Boolean(OWNER_EMAIL) && user?.email === OWNER_EMAIL;
