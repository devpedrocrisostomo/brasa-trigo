
import { waDemo, type Exemplo } from '@/lib/exemplos';
import '@/app/demo.css';

/** Faixa fixa que identifica a página como demonstração da PC Pages (marca fictícia). */
export function DemoBar({ ex }: { ex: Exemplo }) {
  return (
    <div className="demobar" role="note">
      <a href="https://pc-pages.vercel.app/#exemplos" className="demobar-back" aria-label="Voltar para o site da PC Pages">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <b>PC Pages</b>
      </a>
      <span className="demobar-txt">Página de exemplo para <b>{ex.niche.toLowerCase()}</b>. A marca {ex.brand} é fictícia.</span>
      <a className="demobar-cta" href={waDemo(ex.nicheMsg)} target="_blank" rel="noopener noreferrer" data-track={`whatsapp-exemplo-${ex.slug}-barra`}>Quero uma assim</a>
    </div>
  );
}

/** Rodapé comum às páginas de exemplo. */
export function DemoFoot({ ex }: { ex: Exemplo }) {
  return (
    <div className="demofoot">
      <p><b>{ex.brand}</b> é uma marca fictícia, criada pela PC Pages para mostrar como seria uma página de vendas para {ex.niche.toLowerCase()}. Nomes, depoimentos, números e endereços são ilustrativos.</p>
      <div className="demofoot-actions">
        <a href={waDemo(ex.nicheMsg)} target="_blank" rel="noopener noreferrer" data-track={`whatsapp-exemplo-${ex.slug}-rodape`}>Quero uma página assim</a>
        <a href="https://pc-pages.vercel.app/#exemplos">Ver outros exemplos</a>
      </div>
    </div>
  );
}
