function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Converts email addresses in text into mailto links.
 * Legal content can contain {{COMPANY_EMAIL}}, so email linking happens
 * after HTML escaping to keep the address clickable.
 */
function linkifyEmails(text: string): string {
  return text.replace(
    /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g,
    (match) => `<a href="mailto:${match}">${match}</a>`,
  );
}

/**
 * Turns simple legal document text into HTML: intro paragraphs, then blocks
 * starting with "## " become h2 + following paragraph(s). Matches Keystatic/mdoc style.
 */
export function legalBodyToHtml(md: string): string {
  const chunks = md.trim().split(/\n(?=## )/);
  let html = "";
  for (const chunk of chunks) {
    const t = chunk.trim();
    if (!t) continue;
    if (t.startsWith("## ")) {
      const nl = t.indexOf("\n");
      const heading = (nl === -1 ? t.slice(3) : t.slice(3, nl)).trim();
      const rest = nl === -1 ? "" : t.slice(nl + 1).trim();
      const id = slugifyHeading(heading);
      html += `<section id="${escapeHtml(id)}"><h2>${escapeHtml(heading)}</h2>`;
      if (rest) {
        for (const para of rest
          .split(/\n\n+/)
          .map((p) => p.trim())
          .filter(Boolean)) {
          html += renderBlock(para);
        }
      }
      html += `</section>`;
    } else {
      for (const para of t
        .split(/\n\n+/)
        .map((p) => p.trim())
        .filter(Boolean)) {
        html += renderBlock(para);
      }
    }
  }
  return html;
}

// Akapit złożony wyłącznie z linii "- " to lista, żeby definicje i wyliczenia w dokumentach prawnych nie sklejały się w jeden blok.
function renderBlock(block: string): string {
  const lines = block.split("\n").map((line) => line.trim());
  if (lines.every((line) => line.startsWith("- "))) {
    return `<ul>${lines.map((line) => `<li>${linkifyEmails(escapeHtml(line.slice(2)))}</li>`).join("")}</ul>`;
  }
  return `<p>${linkifyEmails(escapeHtml(block))}</p>`;
}

function slugifyHeading(heading: string): string {
  return heading
    .replace(/^\d+\.\s*/, "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Wstawia dane firmy w miejsca {{COMPANY_*}} i {{SITE_URL}}. Dokumenty prawne trzymają tylko placeholdery,
 * więc zmiana danych w company.json aktualizuje je we wszystkich językach naraz.
 */
export function fillCompanyPlaceholders(
  text: string,
  company: { name: string; fullName?: string; address: string; zipCode: string; city: string; email: string; phone: string },
  siteUrl: string,
): string {
  const values: Record<string, string> = {
    COMPANY_NAME: company.name,
    COMPANY_FULL_NAME: company.fullName || company.name,
    COMPANY_ADDRESS: company.address,
    COMPANY_ZIP: company.zipCode,
    COMPANY_CITY: company.city,
    COMPANY_EMAIL: company.email,
    COMPANY_PHONE: company.phone,
    SITE_URL: siteUrl,
  };
  return text.replace(/\{\{([A-Z_]+)\}\}/g, (match, key: string) => values[key] ?? match);
}
