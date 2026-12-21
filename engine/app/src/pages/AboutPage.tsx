import { ChevronRight, Globe, FileText, Lock, Send } from 'lucide-react';
import { FaGithub, FaInstagram } from 'react-icons/fa';
import { PageHeader } from '@/components/PageHeader';
import { settingsUi } from './settingsStyles';
import type { ReactNode } from 'react';

const repository = 'https://github.com/scisims12/Mixify-Web';
const website = 'https://mixify.co.in';
const links = {
  instagram: import.meta.env.VITE_ABOUT_INSTAGRAM_URL || 'https://www.instagram.com/sharmaajikabadabeta',
  telegram: import.meta.env.VITE_ABOUT_TELEGRAM_URL || 'https://t.me/mixify20',
  terms: import.meta.env.VITE_ABOUT_TERMS_URL || 'https://mixify.co.in/terms',
  privacy: import.meta.env.VITE_ABOUT_PRIVACY_URL || 'https://mixify.co.in/privacy',
  developerWebsite: import.meta.env.VITE_ABOUT_DEVELOPER_WEBSITE_URL || 'https://portfolio.mixify.co.in/',
  developerGithub: import.meta.env.VITE_ABOUT_DEVELOPER_GITHUB_URL || 'https://github.com/scisims12',
};
function Social({ href, label, children }: { href?: string; label: string; children: ReactNode }) {
  const cls = 'grid size-11 place-items-center rounded-full bg-quaternary text-primary hover:bg-tertiary';
  return href ? <a className={cls} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>{children}</a> : <span className={`${cls} opacity-40`} title={`${label} – link not configured`} aria-label={`${label} – unavailable`}>{children}</span>;
}
function AboutRow({ icon, title, href, detail }: { icon: ReactNode; title: string; href?: string; detail?: string }) {
  const content = <><span className="text-secondary">{icon}</span><span className="min-w-0 flex flex-col gap-0.5"><span>{title}</span>{(detail || !href) && <span className={settingsUi.rowDetail}>{detail || 'Link not configured'}</span>}</span><span className={settingsUi.value}>{href && <ChevronRight size={16} />}</span></>;
  const cls = `${settingsUi.integration} min-h-[58px]`;
  return href ? <a className={`${cls} ${settingsUi.linkRow}`} href={href} target={href.startsWith('/') ? undefined : '_blank'} rel="noopener noreferrer">{content}</a> : <div className={`${cls} opacity-60`}>{content}</div>;
}
export default function AboutPage() {
  return <div className={settingsUi.centered}>
    <PageHeader title="About Mixify" />
    <div className={settingsUi.body}>
      <section className={`${settingsUi.group} flex flex-col items-center gap-3 px-6 py-8 text-center`}>
        <img src="/developer-avatar.png" alt="Priyanshu Sharma" className="size-24 rounded-full object-cover" />
        <div><h2 className="type-header-emphasized">Priyanshu Sharma</h2><p className="type-body text-secondary mt-1">Developer</p></div>
        <div className="flex gap-4 mt-3"><Social href={links.developerWebsite} label="Developer website"><Globe size={21}/></Social><Social href={links.developerGithub} label="Developer GitHub"><FaGithub size={21}/></Social><Social href={links.instagram} label="Instagram"><FaInstagram size={21}/></Social></div>
      </section>
      <h2 className={settingsUi.sectionHeader}>Community &amp; Info</h2>
      <section className={settingsUi.group}>
        <AboutRow icon={<Globe size={21}/>} title="Mixify Website" href={website}/>
        <AboutRow icon={<Send size={21}/>} title="Telegram channel" href={links.telegram}/>
        <AboutRow icon={<FaGithub size={21}/>} title="View repository" href={repository}/>
        <AboutRow icon={<FileText size={21}/>} title="Terms & Conditions" href={links.terms}/>
        <AboutRow icon={<Lock size={21}/>} title="Privacy Policy" href={links.privacy}/>
      </section>
    </div>
  </div>;
}
