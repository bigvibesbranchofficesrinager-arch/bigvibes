"use client";

import { useEffect, useRef, useState } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import { pushEvent } from "@/lib/tracking";
import { OPEN_QUOTE_EVENT, QUOTE_DIALOG_ID } from "@/lib/quote";

// Enquiry form in a native <dialog>: focus trap, Esc to close and the
// backdrop come from the browser. The form mounts fresh on every open so it
// starts clean and carries the prefill from the button that opened it.
export default function QuoteModal() {
  const dialogRef = useRef(null);
  const [session, setSession] = useState(null); // { key, detail } while open

  useEffect(() => {
    function onOpen(e) {
      setSession((s) => ({ key: (s?.key ?? 0) + 1, detail: e.detail || {} }));
      pushEvent("quote_popup_open", {});
    }
    window.addEventListener(OPEN_QUOTE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_QUOTE_EVENT, onOpen);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (session && dialog && !dialog.open) dialog.showModal();
  }, [session]);

  function close() {
    dialogRef.current?.close();
  }

  return (
    <dialog
      id={QUOTE_DIALOG_ID}
      ref={dialogRef}
      aria-label="Get your free quote"
      onClose={() => setSession(null)}
      // Click on the backdrop (outside the form) closes the popup.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(30rem,calc(100vw-1.5rem))] overflow-x-hidden overflow-y-auto overscroll-contain rounded-3xl bg-transparent p-0 backdrop:bg-navy/60 backdrop:backdrop-blur-sm open:animate-[quote-pop_220ms_ease-out]"
    >
      {session ? (
        <EnquiryForm
          key={session.key}
          idPrefix="pop"
          formId="enquiry_popup"
          initial={session.detail}
          listen={false}
          onClose={close}
        />
      ) : null}
    </dialog>
  );
}
