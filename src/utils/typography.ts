// Polska typografia: jednoliterowe spójniki i przyimki (i, w, z, o, a, u) nie mogą zostać
// na końcu linii, więc wiążemy je twardą spacją z następnym słowem. Dotyczy też liczb z
// jednostkami („30 h”, „2 890 zł”), żeby nie rozpadały się na dwie linie.
const SHORT_WORD = /(^|[\s(„])([aiouwzAIOUWZ]|do|na|od|po|za|ze|we|ku|dla|[Kk]ategori[aięę]|kat\.)\s+/g;
const NUMBER_UNIT = /(\d)\s+(h|zł|PLN|km|min|lat|dni|tygodni|tygodnie|teorii|praktyki|godz\.|godzin|tyg\.)(?=$|[\s.,)])/g;
const NUMBER_GROUP = /(\d)\s(\d{3})(?!\d)/g;

export function noOrphans(text: string): string {
  return text
    .replace(SHORT_WORD, (_, before: string, word: string) => `${before}${word}\u00a0`)
    .replace(NUMBER_GROUP, '$1\u00a0$2')
    .replace(NUMBER_UNIT, '$1\u00a0$2');
}
