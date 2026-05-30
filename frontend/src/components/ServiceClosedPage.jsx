import { useLang } from '../LanguageContext';
import './ServiceClosedPage.css';

const characters = [
  { id: 'joy', nameJa: 'ヨロコビ', nameEn: 'Joy', src: '/characters/joy.png' },
  { id: 'sadness', nameJa: 'カナシミ', nameEn: 'Sadness', src: '/characters/sadness.png' },
  { id: 'anger', nameJa: 'イカリ', nameEn: 'Anger', src: '/characters/anger.png' },
  { id: 'fear', nameJa: 'ビビリ', nameEn: 'Fear', src: '/characters/fear.png' },
  { id: 'disgust', nameJa: 'ムカムカ', nameEn: 'Disgust', src: '/characters/disgust.png' },
];

const copy = {
  ja: {
    status: 'サービス終了のお知らせ',
    title: 'Miracle Headは公開運用を終了しました',
    body: 'AI感情カウンセリングの公開デモは、サーバー運用を停止しました。これまでアクセスしてくださった皆さま、ありがとうございました。',
    noteTitle: '現在ご利用いただける機能',
    noteBody: 'このページはフロントエンドの記録として残しています。相談の送信、履歴の保存、音声再生など、バックエンドを必要とする機能は停止しています。',
    footer: 'Miracle Head · AI感情カウンセリング',
    langButton: 'EN',
  },
  en: {
    status: 'Service Closed',
    title: 'Miracle Head is no longer in public operation',
    body: 'The public demo of the AI emotional counseling app has been shut down. Thank you to everyone who visited and tried it.',
    noteTitle: 'What remains available',
    noteBody: 'This page remains as a frontend record. Features that require the backend, including counseling, saved history, and voice playback, are no longer available.',
    footer: 'Miracle Head · AI Emotional Counseling',
    langButton: '日本語',
  },
};

export default function ServiceClosedPage() {
  const { lang, setLang } = useLang();
  const text = copy[lang] || copy.ja;

  return (
    <main className="service-closed-page">
      <nav className="service-closed-nav">
        <span className="service-closed-logo">Miracle Head</span>
        <button
          className="service-closed-lang"
          onClick={() => setLang(lang === 'ja' ? 'en' : 'ja')}
          type="button"
        >
          {text.langButton}
        </button>
      </nav>

      <section className="service-closed-hero" aria-labelledby="service-closed-title">
        <div className="service-closed-characters" aria-hidden="true">
          {characters.map((character) => (
            <div className={`service-closed-avatar service-closed-${character.id}`} key={character.id}>
              <img src={character.src} alt="" />
            </div>
          ))}
        </div>

        <p className="service-closed-status">{text.status}</p>
        <h1 id="service-closed-title">{text.title}</h1>
        <p className="service-closed-body">{text.body}</p>

        <div className="service-closed-note">
          <span>{text.noteTitle}</span>
          <p>{text.noteBody}</p>
        </div>
      </section>

      <footer className="service-closed-footer">
        <span>{text.footer}</span>
      </footer>
    </main>
  );
}
