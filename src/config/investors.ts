/* Where the investor interest form on /investors sends its answers (the founder's request,
   2026-11-29, modelled on cura.cx/investors).

   googleForm: the founder's own Google Form for investor interest, once created. Each field's
   ID ("entry.123...") comes from the form's public page (FB_PUBLIC_LOAD_DATA_). Until formId is
   filled in, the page checks the answers and then says plainly that nothing was sent, as the
   early-access form does. Google drops an answer it does not accept, without telling anyone, so
   the Google Form must accept everything this page sends: no required question the page does not
   send, and "Investor type" and "Indicative range" as Short answer (or with exactly the options
   below). */
export const investorForm = {
  formId: "",
  entries: {
    name: "",
    email: "",
    organisation: "",
    role: "",
    country: "",
    type: "",
    range: "",
    message: "",
    consent: "",
  },
};

export const investorTypes = [
  "Angel investor",
  "Venture capital fund",
  "Accelerator or incubator",
  "Family office",
  "Corporate",
  "Other",
];

export const investmentRanges = [
  "Under $25K",
  "$25K to $100K",
  "$100K to $500K",
  "Over $500K",
  "Prefer not to say",
];
