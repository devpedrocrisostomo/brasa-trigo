import type { Metadata } from 'next';
import { Bricolage_Grotesque } from 'next/font/google';
import { DemoBar, DemoFoot } from '@/components/DemoBar';
import { Arrow, Chat, Check } from '@/components/Icons';
import { exemplo, waDemo } from '@/lib/exemplos';
import './style.css';

const font = Bricolage_Grotesque({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--f-bt', display: 'swap' });
const ex = exemplo('hamburgueria');
const wa = waDemo(ex.nicheMsg);
/** O botão de pedido abre o cardápio digital de demonstração da PC Pages (mesma marca fictícia). */
const cardapio = 'https://pc-pages.vercel.app/demo/cardapio';

export const metadata: Metadata = {
  title: 'Exemplo: página de vendas para hamburgueria | PC Pages',
  description: 'Demonstração da PC Pages com uma marca fictícia: página de hamburgueria com cardápio digital e pedido direto no WhatsApp, sem taxa de aplicativo.',
  robots: { index: false, follow: true },
};

const destaques = [
  { n: 'Brasa Clássico', d: 'Pão brioche, blend 160 g, queijo prato, alface, tomate e molho da casa.', p: '29,90', tag: 'Mais vendido', tone: 'a' },
  { n: 'Smash Duplo', d: 'Dois smash de 90 g, cheddar, cebola caramelizada e picles.', p: '32,90', tag: 'Na chapa', tone: 'b' },
  { n: 'Bacon Trigo', d: 'Blend 160 g, bacon crocante, cheddar e maionese defumada.', p: '34,90', tag: 'Da casa', tone: 'c' },
  { n: 'Verde da Casa', d: 'Burger de grão-de-bico, queijo coalho, rúcula e tomate seco.', p: '31,90', tag: 'Vegetariano', tone: 'd' },
];

const passos = [
  ['Abra o cardápio', 'Pelo QR code na mesa, pelo link da bio ou pelo botão desta página. Tudo com foto, descrição e preço.'],
  ['Monte o seu pedido', 'Escolha os lanches, ajuste as quantidades e diga se é na mesa, retirada ou delivery.'],
  ['Envie no WhatsApp', 'O pedido chega pronto para a cozinha, com total e endereço. Sem ligação e sem erro de anotação.'],
];

const motivos = [
  ['Preço de balcão', 'Pedindo direto, você não paga a taxa que os aplicativos cobram em cima do lanche.'],
  ['Feito na hora', 'Blend moído aqui, pão de fermentação natural entregue toda manhã por uma padaria do bairro.'],
  ['Entrega própria', 'Nossos entregadores saem da loja direto para a sua casa, em até 40 minutos no Benfica e arredores.'],
];

const depo = [
  ['Peço toda sexta. Mando o pedido pelo cardápio e em meia hora está aqui, quentinho.', 'Larissa, Benfica'],
  ['O smash duplo é o melhor de Fortaleza, e pedindo direto sai mais barato que no app.', 'Diego, Fátima'],
  ['Fomos com as crianças, pedimos pelo QR code da mesa e nem precisou chamar o garçom.', 'Patrícia, José Bonifácio'],
];

const faq = [
  ['Qual a taxa de entrega?', 'R$6 para o Benfica e bairros vizinhos. Para outros bairros, mande o endereço no WhatsApp que a gente confirma.'],
  ['Quais formas de pagamento?', 'Pix, cartão na entrega e dinheiro. No salão, também aceitamos vale-refeição.'],
  ['Tem opção sem glúten ou vegetariana?', 'O Verde da Casa é vegetariano. Para pão sem glúten, avise na observação do pedido.'],
  ['Posso retirar no balcão?', 'Pode. Escolha retirada no cardápio e chegue no horário que a gente avisar pelo WhatsApp.'],
  ['Fazem pedido para festa ou empresa?', 'Fazemos combos para grupos a partir de 10 pessoas. Chame no WhatsApp com a data e a quantidade.'],
];

const Burger = () => (
  <svg viewBox="0 0 240 220" aria-hidden="true" className="bt-burger">
    <path className="bt-b-top" d="M30 92c0-44 40-70 90-70s90 26 90 70z" />
    <g className="bt-b-seed"><ellipse cx="80" cy="50" rx="6" ry="3" /><ellipse cx="118" cy="40" rx="6" ry="3" /><ellipse cx="156" cy="52" rx="6" ry="3" /><ellipse cx="100" cy="68" rx="6" ry="3" /><ellipse cx="140" cy="70" rx="6" ry="3" /></g>
    <path className="bt-b-lettuce" d="M24 100c12-10 20 8 32-2s20 8 32-2 20 8 32-2 20 8 32-2 20 8 32-2 20 8 32 0v10H24z" />
    <rect className="bt-b-cheese" x="28" y="108" width="184" height="12" rx="3" />
    <path className="bt-b-drip" d="M60 118h20v14a10 10 0 0 1-20 0zM150 118h18v10a9 9 0 0 1-18 0z" />
    <rect className="bt-b-meat" x="26" y="118" width="188" height="34" rx="16" />
    <rect className="bt-b-tomato" x="36" y="150" width="168" height="10" rx="5" />
    <path className="bt-b-bottom" d="M32 160h176v14c0 16-14 26-30 26H62c-16 0-30-10-30-26z" />
  </svg>
);

export default function BrasaTrigo() {
  return <div className={`ex-bt ${font.variable}`}>
    <DemoBar ex={ex} />

    <header className="bt-top"><div className="bt-wrap bt-top-in">
      <span className="bt-logo"><span className="bt-logo-mark" aria-hidden="true">B&amp;T</span>Brasa &amp; Trigo</span>
      <nav aria-label="Seções"><a href="#cardapio">Cardápio</a><a href="#como">Como pedir</a><a href="#onde">Onde fica</a><a href="#duvidas">Dúvidas</a></nav>
      <a className="bt-btn bt-btn-sm" href={cardapio} data-track="cardapio-exemplo-hamburgueria-topo">Pedir agora</a>
    </div></header>

    <main>
      <section className="bt-hero"><div className="bt-wrap bt-hero-grid">
        <div>
          <p className="bt-kicker">Hamburgueria artesanal no Benfica, Fortaleza</p>
          <h1>Smash na chapa e pedido direto no seu WhatsApp.</h1>
          <p className="bt-lead">Escolha no cardápio digital, envie o pedido em dois toques e receba em casa em até 40 minutos. Sem taxa de aplicativo.</p>
          <div className="bt-actions">
            <a className="bt-btn" href={cardapio} data-track="cardapio-exemplo-hamburgueria-hero">Ver cardápio e pedir <Arrow size={18} /></a>
            <a className="bt-ghost" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-hamburgueria-hero"><Chat size={20} /> Falar no WhatsApp</a>
          </div>
          <ul className="bt-chips"><li><Check size={16} /> Delivery próprio</li><li><Check size={16} /> Retirada no balcão</li><li><Check size={16} /> QR code na mesa</li></ul>
        </div>
        <div className="bt-art" aria-hidden="true">
          <div className="bt-plate"><Burger /></div>
          <div className="bt-float bt-f1"><span className="bt-dot" /> Pedido #128 enviado<b>Smash Duplo + batata</b></div>
          <div className="bt-float bt-f2"><span className="bt-stars">★★★★★</span><b>4,8 no Google</b><small>870 avaliações</small></div>
        </div>
      </div></section>

      <div className="bt-strip" aria-hidden="true"><div className="bt-strip-in">{Array.from({ length: 2 }).map((_, k) => <span key={k}>Blend moído na casa ✦ Pão de fermentação natural ✦ Batata cortada no dia ✦ Molhos da casa ✦ </span>)}</div></div>

      <section className="bt-sec" id="cardapio"><div className="bt-wrap">
        <div className="bt-head"><h2>Os queridinhos da casa</h2><p>Um pedaço do cardápio. O completo, com combos, porções e sobremesas, está no cardápio digital.</p></div>
        <div className="bt-menu">{destaques.map(d => <article key={d.n} className={`bt-item bt-tone-${d.tone}`}>
          <div className="bt-item-art" aria-hidden="true"><Burger /></div>
          <span className="bt-tag">{d.tag}</span>
          <h3>{d.n}</h3>
          <p>{d.d}</p>
          <div className="bt-item-foot"><b>R$ {d.p}</b><a href={cardapio} data-track={`cardapio-exemplo-hamburgueria-item`} aria-label={`Pedir ${d.n}`}>Pedir</a></div>
        </article>)}</div>
        <div className="bt-center"><a className="bt-btn" href={cardapio} data-track="cardapio-exemplo-hamburgueria-destaques">Abrir o cardápio completo <Arrow size={18} /></a></div>
      </div></section>

      <section className="bt-sec bt-dark" id="como"><div className="bt-wrap bt-how">
        <div>
          <div className="bt-head bt-head-col"><h2>Pedir é rápido assim</h2><p>Na mesa, na retirada ou no delivery, o caminho é o mesmo.</p></div>
          <ol className="bt-steps">{passos.map(([t, d], i) => <li key={t}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
          <a className="bt-btn" href={cardapio} data-track="cardapio-exemplo-hamburgueria-como">Testar o cardápio <Arrow size={18} /></a>
        </div>
        <div className="bt-phone" aria-hidden="true">
          <div className="bt-phone-top"><span className="bt-av">B&amp;T</span><div><b>Brasa &amp; Trigo</b><small>online</small></div></div>
          <div className="bt-chat">
            <p className="bt-msg bt-msg-out"><b>Pedido — Brasa &amp; Trigo</b> (Delivery)<br />Nome: Larissa<br /><br />1x Smash Duplo — R$ 32,90<br />1x Batata rústica — R$ 19,90<br />2x Refrigerante lata — R$ 13,00<br />Taxa de entrega — R$ 6,00<br /><b>Total: R$ 71,80</b><br />Endereço: Rua Carapinima, 1200<span>20:14 ✓✓</span></p>
            <p className="bt-msg bt-msg-in">Recebido, Larissa! Seu pedido sai em 30 minutos. 🍔<span>20:15</span></p>
          </div>
        </div>
      </div></section>

      <section className="bt-promo"><div className="bt-wrap bt-promo-in">
        <p className="bt-promo-day">Toda terça</p>
        <h2>Smash Duplo + batata rústica por <b>R$ 39,90</b></h2>
        <a className="bt-btn bt-btn-dark" href={cardapio} data-track="cardapio-exemplo-hamburgueria-promo">Quero a promoção</a>
      </div></section>

      <section className="bt-sec"><div className="bt-wrap">
        <div className="bt-head"><h2>Por que pedir direto com a gente</h2><p>O mesmo lanche do salão, sem intermediário no meio.</p></div>
        <div className="bt-why">{motivos.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div></section>

      <section className="bt-sec bt-soft"><div className="bt-wrap">
        <div className="bt-head"><h2>Quem pede, volta</h2><p>Avaliações de clientes, publicadas com autorização.</p></div>
        <div className="bt-quotes">{depo.map(([q, n]) => <figure key={n}><span className="bt-stars">★★★★★</span><blockquote>“{q}”</blockquote><figcaption>{n}</figcaption></figure>)}</div>
      </div></section>

      <section className="bt-sec" id="onde"><div className="bt-wrap bt-where">
        <div className="bt-map" aria-hidden="true"><span className="bt-pin" /><i /><i /><i /><i /></div>
        <div>
          <p className="bt-kicker">Onde fica</p>
          <h2>Rua Carapinima, 1450, Benfica</h2>
          <p className="bt-addr">Endereço ilustrativo. A 5 minutos da Av. da Universidade, com mesas na calçada.</p>
          <dl className="bt-hours">
            <div><dt>Terça a quinta</dt><dd>18h às 23h</dd></div>
            <div><dt>Sexta e sábado</dt><dd>18h à 0h</dd></div>
            <div><dt>Domingo</dt><dd>17h às 22h</dd></div>
            <div><dt>Segunda</dt><dd>Fechado</dd></div>
          </dl>
          <p className="bt-area"><b>Delivery:</b> Benfica, Fátima, José Bonifácio, Parquelândia, Jardim América e Centro.</p>
        </div>
      </div></section>

      <section className="bt-sec bt-soft" id="duvidas"><div className="bt-wrap bt-split">
        <div className="bt-head bt-head-col"><h2>Dúvidas comuns</h2><p>Não achou a sua? Pergunte no WhatsApp.</p></div>
        <div className="bt-faq">{faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>

      <section className="bt-cta"><div className="bt-wrap bt-cta-in">
        <div>
          <h2>Bateu a fome? A chapa já está quente.</h2>
          <p>Hoje a partir das 18h. Pedido pelo cardápio digital, entrega em até 40 minutos.</p>
        </div>
        <div className="bt-cta-actions">
          <a className="bt-btn bt-btn-light" href={cardapio} data-track="cardapio-exemplo-hamburgueria-final">Fazer meu pedido <Arrow size={18} /></a>
          <a className="bt-ghost bt-ghost-light" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-hamburgueria-final"><Chat size={20} /> WhatsApp</a>
        </div>
      </div></section>
    </main>

    <DemoFoot ex={ex} />
    <a className="bt-float-wa" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp" data-track="whatsapp-exemplo-hamburgueria-flutuante"><Chat size={28} /></a>
  </div>;
}
