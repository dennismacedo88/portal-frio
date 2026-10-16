// Formatação de BTUs. Separador de milhar manual para o resultado ser igual
// no servidor e no navegador (sem depender do ICU de cada ambiente).

export function formatarNumero(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function formatarBtu(n: number): string {
  return `${formatarNumero(n)} BTUs`;
}

export function formatarFaixaBtu(min: number, max: number): string {
  return `${formatarNumero(min)} a ${formatarNumero(max)} BTUs`;
}
