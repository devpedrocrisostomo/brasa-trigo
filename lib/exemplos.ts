/* Páginas de exemplo da PC Pages. Todas as marcas são fictícias. */

/** Compra da página de vendas da PC Pages (checkout na Cakto, plano Essencial). */
export const COMPRAR_PAGINA = 'https://pay.cakto.com.br/9ak3jsx_1456721';

/** Botões do negócio fictício: abrem o WhatsApp com a mensagem pronta e sem número, como demonstração.
 *  Na página real, aqui entra o número do cliente. */
export const waDemo = (_nicho?: string) =>
  `https://wa.me/?text=${encodeURIComponent('Olá! Vim pela página e quero mais informações.')}`;

export type Exemplo = {
  slug: string;
  brand: string;
  niche: string;
  /** como o nicho aparece em textos */
  nicheMsg: string;
  what: string;
  bg: string;
  fg: string;
  accent: string;
};

export const exemplos: Exemplo[] = [
  { slug: 'clinica-odontologica', brand: 'Odonto Maré', niche: 'Odontologia', nicheMsg: 'clínica odontológica', what: 'Agendamento de avaliação para implantes e lentes', bg: '#E6F4F3', fg: '#0B3B3C', accent: '#12A39A' },
  { slug: 'estetica', brand: 'Lúmina Estética', niche: 'Estética', nicheMsg: 'clínica de estética', what: 'Protocolos faciais com agenda pelo WhatsApp', bg: '#F5ECE6', fg: '#3B2520', accent: '#B9776A' },
  { slug: 'advocacia', brand: 'Valente Advocacia', niche: 'Advocacia', nicheMsg: 'escritório de advocacia', what: 'Direito previdenciário: análise de aposentadoria', bg: '#14251F', fg: '#F1EBDD', accent: '#C9A45C' },
  { slug: 'hamburgueria', brand: 'Brasa & Trigo', niche: 'Hamburgueria', nicheMsg: 'hamburgueria', what: 'Pedido pelo cardápio digital direto no WhatsApp', bg: '#1E1510', fg: '#FFF1DC', accent: '#F2672E' },
];

export const exemplo = (slug: string) => exemplos.find(e => e.slug === slug)!;
