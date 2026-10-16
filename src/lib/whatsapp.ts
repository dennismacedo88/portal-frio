// Gerador único de links do WhatsApp. Sem imports de runtime para poder ser
// testado direto com `node --test` (scripts/whatsapp.test.mjs).

const NUMERO_VALIDO = /^55\d{11}$/;

export function numeroValido(numero: string): boolean {
  return NUMERO_VALIDO.test(numero);
}

/** Retorna null (e avisa no console) se o número não for 55 + DDD + 9 dígitos. */
export function linkWhatsApp(numero: string, mensagem: string): string | null {
  if (!numeroValido(numero)) {
    console.warn(`[WhatsApp] Número inválido ou placeholder: "${numero}". Botão desabilitado.`);
    return null;
  }
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

/** "5586995127296" -> "(86) 99512-7296" */
export function formatarTelefone(numero: string): string {
  if (!numeroValido(numero)) return numero;
  const ddd = numero.slice(2, 4);
  const parte1 = numero.slice(4, 9);
  const parte2 = numero.slice(9);
  return `(${ddd}) ${parte1}-${parte2}`;
}

/** "5586995127296" -> "+55 86 99512-7296" (formato para dados estruturados) */
export function formatarTelefoneInternacional(numero: string): string {
  if (!numeroValido(numero)) return numero;
  return `+55 ${numero.slice(2, 4)} ${numero.slice(4, 9)}-${numero.slice(9)}`;
}
