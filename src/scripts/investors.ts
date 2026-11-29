/* The investor interest form on /investors: checks the answers in the page, then posts them to
   the founder's Google Form (src/config/investors.ts). With no form connected it never pretends:
   it says nothing was sent. Analytics events carry no answers. */

type Fields = {
  name: string;
  email: string;
  organisation: string;
  role: string;
  country: string;
  type: string;
  range: string;
  message: string;
  consent: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAMES: (keyof Fields)[] = ["name", "email", "organisation", "role", "country", "type", "range", "message", "consent"];

const track = (event: string) =>
  window.dispatchEvent(new CustomEvent("sf:track", { detail: { event } }));

export function validate(f: Fields): Partial<Record<keyof Fields, string>> {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!f.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(f.email.trim())) errors.email = "Please enter a valid email address, like name@fund.com.";
  if (f.organisation.trim().length < 2) errors.organisation = "Please enter your company, fund or organisation, or write Independent.";
  if (f.country.trim().length < 2) errors.country = "Please tell us your country or region.";
  if (!f.type) errors.type = "Please choose the kind of investor you are.";
  if (!f.consent) errors.consent = "Please agree, so we can reply to you.";
  return errors;
}

export function initInvestorForm(form: HTMLFormElement): void {
  form.noValidate = true;
  const endpoint = (form.dataset.endpoint ?? "").trim();
  const status = form.querySelector<HTMLElement>("[data-status]");
  const submit = form.querySelector<HTMLButtonElement>("[data-submit]");
  const label = form.querySelector<HTMLElement>("[data-submit-label]");
  const idleLabel = label?.textContent ?? "";
  let started = false;

  const read = (): Fields => {
    const data = new FormData(form);
    const out = {} as Fields;
    NAMES.forEach((n) => (out[n] = String(data.get(n) ?? "")));
    return out;
  };

  const show = (tone: "success" | "error" | "info", message: string) => {
    if (!status) return;
    status.dataset.tone = tone;
    status.textContent = message;
  };

  const setErrors = (errors: Partial<Record<keyof Fields, string>>) => {
    form.querySelectorAll<HTMLElement>("[data-error-for]").forEach((slot) => {
      const name = slot.dataset.errorFor as keyof Fields;
      const message = errors[name] ?? "";
      slot.textContent = message;
      form.querySelectorAll<HTMLElement>(`[name="${name}"]`).forEach((c) => c.setAttribute("aria-invalid", message ? "true" : "false"));
    });
  };

  const onChange = (event: Event) => {
    if (!started) {
      started = true;
      track("investor_form_start");
    }
    const target = event.target as HTMLInputElement;
    if (target.getAttribute("aria-invalid") === "true" && !validate(read())[target.name as keyof Fields]) {
      target.setAttribute("aria-invalid", "false");
      const slot = form.querySelector<HTMLElement>(`[data-error-for="${target.name}"]`);
      if (slot) slot.textContent = "";
    }
  };
  form.addEventListener("input", onChange);
  form.addEventListener("change", onChange);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (status) status.textContent = "";
    const fields = read();
    const errors = validate(fields);
    setErrors(errors);
    const first = NAMES.find((n) => errors[n]);
    if (first) {
      track("investor_form_error");
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    // A filled hidden field means a bot: stop quietly, send nothing.
    const trap = form.elements.namedItem("inv_hp_check") as HTMLInputElement | null;
    if (trap?.value) return;

    if (!endpoint) {
      show("info", "Thank you. This form is not connected yet, so nothing was sent. Please email support@solofactory.ai in the meantime.");
      return;
    }

    if (submit) submit.disabled = true;
    if (label) label.textContent = "Sending…";
    try {
      // Google Forms does not allow cross-origin reads, so its answer cannot be inspected.
      const ids = JSON.parse(form.dataset.entries ?? "{}") as Record<keyof Fields, string>;
      const body = new URLSearchParams();
      NAMES.forEach((n) => {
        const value = n === "consent" ? (fields.consent ? "Yes" : "") : fields[n].trim();
        if (ids[n] && value) body.append(ids[n], value);
      });
      await fetch(endpoint, { method: "POST", mode: "no-cors", body });
      form.reset();
      setErrors({});
      track("investor_form_submit_success");
      show("success", `Thank you, ${fields.name.trim()}. Rajesh will read your note and get back to you by email.`);
    } catch {
      track("investor_form_error");
      show("error", "We couldn't send that just now. Please check your connection and try again.");
    } finally {
      if (submit) submit.disabled = false;
      if (label) label.textContent = idleLabel;
    }
  });
}
