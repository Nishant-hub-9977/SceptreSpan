import { createContext, useContext, useState, type ReactNode } from "react";

const GUEST_KEY = "ss_guest_mode";
const GUEST_COOKIE = "ss-guest-id";
const GUEST_UUID_KEY = "ss_guest_uuid";

interface GuestContextType {
  isGuest: boolean;
  enterGuestMode: () => void;
  exitGuestMode: () => void;
}

const GuestContext = createContext<GuestContextType>({
  isGuest: false,
  enterGuestMode: () => {},
  exitGuestMode: () => {},
});

function setGuestCookie(id: string) {
  document.cookie = `${GUEST_COOKIE}=${id}; path=/; max-age=${7 * 24 * 3600}; SameSite=Lax`;
}

function clearGuestCookie() {
  document.cookie = `${GUEST_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
}

export function GuestProvider({ children }: { children: ReactNode }) {
  const [isGuest, setIsGuest] = useState(() => !!localStorage.getItem(GUEST_KEY));

  const enterGuestMode = () => {
    let guestId = localStorage.getItem(GUEST_UUID_KEY);
    if (!guestId) {
      guestId = crypto.randomUUID();
      localStorage.setItem(GUEST_UUID_KEY, guestId);
    }
    setGuestCookie(guestId);
    localStorage.setItem(GUEST_KEY, "1");
    setIsGuest(true);
  };

  const exitGuestMode = () => {
    clearGuestCookie();
    localStorage.removeItem(GUEST_KEY);
    localStorage.removeItem(GUEST_UUID_KEY);
    setIsGuest(false);
  };

  return (
    <GuestContext.Provider value={{ isGuest, enterGuestMode, exitGuestMode }}>
      {children}
    </GuestContext.Provider>
  );
}

export function useGuestMode() {
  return useContext(GuestContext);
}
