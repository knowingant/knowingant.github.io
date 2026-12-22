import * as React from "react";

import type { JSX } from "react";

/// Copies the room's link (phone layout, where the address is a chore to
/// select).
const CopyLinkButton = (): JSX.Element => {
  const [copied, setCopied] = React.useState<boolean>(false);
  React.useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <button
      type="button"
      className="normal"
      onClick={() => {
        navigator.clipboard.writeText(window.location.href).then(
          () => setCopied(true),
          (error) => console.error("Could not copy the link:", error),
        );
      }}
    >
      {copied ? "Copied" : "Copy link"}
    </button>
  );
};

export default CopyLinkButton;
