import * as React from "react";

/// Whether the phone layout is in use. Provided by `Root` around the pages
/// that have one; everything else (and every desktop) sees `false`.
export const PhoneContext = React.createContext<boolean>(false);

export const usePhone = (): boolean => React.useContext(PhoneContext);

const MAX_PHONE_WIDTH = 600;

/// A touch screen no wider than a phone, held upright. This looks at the
/// screen, not the viewport: without a viewport meta phones report ~980px,
/// and the on-screen keyboard changes the viewport's height.
export const isPhoneScreen = (): boolean =>
  window.matchMedia("(pointer: coarse)").matches &&
  Math.min(window.screen.width, window.screen.height) <= MAX_PHONE_WIDTH &&
  window.screen.orientation?.type.startsWith("landscape") !== true;

/// `isPhoneScreen`, kept up to date as the phone is turned.
export const usePhoneScreen = (): boolean => {
  const [phone, setPhone] = React.useState<boolean>(isPhoneScreen);
  React.useEffect(() => {
    const update = (): void => setPhone(isPhoneScreen());
    window.addEventListener("resize", update);
    window.screen.orientation?.addEventListener?.("change", update);
    return () => {
      window.removeEventListener("resize", update);
      window.screen.orientation?.removeEventListener?.("change", update);
    };
  }, []);
  return phone;
};
