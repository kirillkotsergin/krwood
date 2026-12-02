/**
 * Helpers that fill the contact form from elsewhere on the page — a product
 * card's quote button, the order calculator, the B2B button.
 *
 * Nothing the visitor typed is ever overwritten: the message is replaced only
 * while it is empty or still holds the text a helper put there itself.
 */

const MESSAGE_ID = 'message';
let tracking = false;

function messageField(): HTMLTextAreaElement | null {
  return document.getElementById(MESSAGE_ID) as HTMLTextAreaElement | null;
}

/** Puts `text` into the message unless the visitor has written their own. */
export function prefillMessage(text: string): void {
  const field = messageField();
  if (field === null || text === '') return;

  if (!tracking) {
    tracking = true;
    // Typing over a pre-filled text makes it the visitor's own.
    field.addEventListener('input', () => {
      if (field.dataset.autofill !== field.value) delete field.dataset.autofill;
    });
  }

  const untouched = field.value.trim() === '' || field.dataset.autofill === field.value;
  if (!untouched) return;

  field.value = text;
  field.dataset.autofill = text;
  // Lets the form clear a "required" error it may be showing.
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

/** Selects the "private customer" or "company with VAT" option, if the form has one. */
export function selectRole(role: 'private' | 'company'): void {
  const radio = document.querySelector<HTMLInputElement>(`input[name="role"][value="${role}"]`);
  if (radio !== null && !radio.checked) {
    radio.checked = true;
    radio.dispatchEvent(new Event('change', { bubbles: true }));
  }
}
