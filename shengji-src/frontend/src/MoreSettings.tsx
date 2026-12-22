import * as React from "react";

import type { JSX } from "react";

/// The rarely changed room settings, behind a link in the phone layout.
const MoreSettings = (props: { children: React.ReactNode }): JSX.Element => {
  const [open, setOpen] = React.useState<boolean>(false);
  return (
    <>
      <p>
        <a
          href={window.location.href}
          onClick={(evt) => {
            evt.preventDefault();
            setOpen(!open);
          }}
        >
          {open ? "Fewer settings" : "More settings"}
        </a>
      </p>
      {open ? props.children : null}
    </>
  );
};

export default MoreSettings;
