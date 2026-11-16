/**
 * Numer telefonu z formularzy klientów. Przyjmujemy to, co ludzie wpisują
 * naturalnie: spacje, myślniki, nawiasy, kropki, "+48" albo "0048" z przodu.
 * Polski numer (9 cyfr) zapisujemy jako "+48 600 100 200", zagraniczny jako
 * "+<cyfry>" - żeby w panelu i w mailu dało się go od razu wybrać.
 */
export function normalizePhone(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/[^\d\s+().-]/.test(trimmed)) return null;
  let digits = trimmed.replace(/\D/g, "");
  const international = trimmed.startsWith("+") || digits.startsWith("00");
  if (digits.startsWith("00")) digits = digits.slice(2);

  if (!international && digits.length === 9) digits = `48${digits}`;
  if (digits.startsWith("48")) {
    const local = digits.slice(2);
    if (local.length !== 9) return null;
    return `+48 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
  }
  if (!international) return null;
  if (digits.length < 8 || digits.length > 15) return null;
  return `+${digits}`;
}

export const PHONE_ERROR = "Podaj numer telefonu, np. 600 100 200.";
export const PHONE_ERROR_PLURAL = "Podajcie numer telefonu, np. 600 100 200.";
