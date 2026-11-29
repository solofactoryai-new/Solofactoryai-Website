/* Where the investor interest form on /investors sends its answers (the founder's request,
   2026-11-29, modelled on cura.cx/investors).

   googleForm: the founder's Google Form. Each field's ID ("entry.123...") comes from the
   form's public page (FB_PUBLIC_LOAD_DATA_). Google drops an answer it does not accept, without
   telling anyone, so the form must accept everything this page sends, and must not require
   sign-in (Settings, Responses: collect email "Do not collect", no "Limit to 1 response"). */
/* Connected 2026-11-29 to the founder's form (its title reads "Contact information"). Name,
   Email, Company and Investor type are required there, so the page requires them too. Investor
   type is multiple choice: each value below must match a choice in the Google Form exactly,
   including the trailing comma in "Accelerator or Incubator,". Change both together. There is
   no Consent question (the tick box stays on the page), and Message goes to the form's
   "Comments" paragraph question. */
export const investorForm = {
  /* Paused 2026-11-29: the founder's hand-made form (1FAIpQLSeqQiBM2CFo5O9oq6Yc6VBcZbytMjz-RXWAhmMlrR8NOBVOsw)
     refuses answers posted from another website (HTTP 401), and the page cannot see that, so it
     would thank investors for answers that never arrive. With formId empty the page says plainly
     that nothing was sent and gives the email address. Put the script-made form's ID here (and
     its entry IDs below) once it is created. */
  formId: "",
  entries: {
    name: "entry.2005620554",
    email: "entry.1045781291",
    organisation: "entry.1065046570",
    role: "entry.1166974658",
    country: "entry.1434435541",
    type: "entry.1201830457",
    range: "entry.2091240148",
    message: "entry.839337160",
    consent: "",
  },
};

/* label: what the page shows; value: the Google Form's choice, sent exactly. */
export const investorTypes = [
  { label: "Angel investor", value: "Angel" },
  { label: "Venture capital fund", value: "VC fund" },
  { label: "Accelerator or incubator", value: "Accelerator or Incubator," },
  { label: "Family office", value: "Family office" },
  { label: "Corporate", value: "Corporate" },
  { label: "Other", value: "Others" },
];

/* The founder's ranges (2026-11-29), exactly as in the Google Form's choices. */
export const investmentRanges = [
  "Under $25K",
  "$25K to $100K",
  "$100K to $500K",
  "$500K to $1M",
  "Over $1M",
  "Prefer not to say",
];
