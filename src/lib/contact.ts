export const contactLimits = { name: 100, email: 254, message: 1500 } as const;
export const contactSubject = "Portfolio inquiry";
export const contactChallengeAction = "portfolio-contact";

type ContactField = keyof typeof contactLimits;
export type ContactFields = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export function validateContact(input: unknown) {
  const fields =
    input && typeof input === "object"
      ? (input as Partial<Record<ContactField, unknown>>)
      : {};
  const values = {
    name: typeof fields.name === "string" ? fields.name.trim() : "",
    email: typeof fields.email === "string" ? fields.email.trim() : "",
    message: typeof fields.message === "string" ? fields.message.trim() : "",
  };
  const errors: ContactErrors = {};

  if (
    !values.name ||
    values.name.length > contactLimits.name ||
    /[\r\n]/.test(values.name)
  ) {
    errors.name = "Enter a name of 1 to 100 characters.";
  }
  if (
    values.email.length > contactLimits.email ||
    !/^[^\s@,<>;]+@[^\s@,<>;]+\.[^\s@,<>;]+$/.test(values.email)
  ) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.message || values.message.length > contactLimits.message) {
    errors.message = "Enter a message of 1 to 1,500 characters.";
  }

  return { values, errors };
}

export function contactBody({ name, email, message }: ContactFields) {
  return `${message}\n\n${name}\n${email}`;
}
