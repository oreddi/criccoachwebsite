import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_EMAIL, DocPage } from '@/components/SiteChrome';

export const metadata: Metadata = {
  title: 'Privacy – CricCoach',
  description: 'What CricCoach collects, why, who helps us run it, and how to delete your data.',
};

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function Privacy() {
  return (
    <DocPage title="Privacy" updated="16 December 2026">
      <p>CricCoach is a cricket batting app made by Altrun Sports LLC (“we”). This page explains, in plain words, what we collect when you use the CricCoach app, the coach website and this website, why we collect it, and what you can do about it.</p>

      <div className="card">
        <p><b>The short version.</b> We use your videos to analyse your batting and show you the results. We do not sell your data, and we do not show adverts. Your coach sees your shots only if you connect to them. You can delete your account and all your videos from the app at any time.</p>
      </div>

      <h2>What we collect</h2>
      <ul>
        <li><b>Your account:</b> your email address, or your Apple or Google sign-in, and the name you give.</li>
        <li><b>Your profile:</b> whether you are a player or a coach, your age range (for example “13-18”), and your batting role.</li>
        <li><b>Your videos:</b> the batting videos you film or upload, and the phone position you tell us.</li>
        <li><b>Your results:</b> the checkpoint scores, frames, notes and progress the app makes from your videos.</li>
        <li><b>Coach notes:</b> written and voice notes your coach leaves on your shots, and the link between you and your coach.</li>
        <li><b>Alerts:</b> a device token so we can tell you when a shot is ready or your coach sends a note. You can turn alerts off in your phone’s settings.</li>
        <li><b>How the app is used:</b> simple usage events (for example that an upload finished) and crash reports, so we can fix problems and improve the app.</li>
        <li><b>Purchases:</b> which plan you are on. Payments are handled by Apple; we never see your card details.</li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>To analyse your batting and show you your scores, notes and progress.</li>
        <li>To let a coach you connect with see your shots and send you notes.</li>
        <li>To run your account and your plan, and to answer your questions.</li>
        <li>To keep the app working, safe and improving.</li>
      </ul>
      <p>We do not sell your data and we do not use it for advertising.</p>

      <h2>How your video is analysed</h2>
      <p>Your video is processed on our servers. A pose model finds the batter’s body positions in each frame and scores each checkpoint. To write short notes and to find the moment the ball meets the bat, we send selected frames and scores to an AI service (Anthropic). It processes them only to give us the result.</p>
      <p>Scores are training guidance from an automatic check, not a coach’s judgement.</p>

      <h2>Who can see your shots</h2>
      <ul>
        <li><b>You.</b></li>
        <li><b>Your coach</b>, only if you connect using their coach code. They can see your shots, scores and notes, and send you notes.</li>
        <li><b>Our team</b>, only when needed to run the service, check the analysis is working, or help you when you ask.</li>
      </ul>
      <p>We do not share your videos publicly.</p>

      <h2>Services that help us run CricCoach</h2>
      <p>We use trusted providers that store or process data for us, only to run the service:</p>
      <ul>
        <li>Supabase: accounts and app data.</li>
        <li>Cloudflare R2: storing videos and frames.</li>
        <li>Railway and Upstash: running our servers and the analysis queue.</li>
        <li>Anthropic: AI that helps write notes and find the contact moment.</li>
        <li>PostHog: app usage events. Sentry: crash and error reports.</li>
        <li>Apple and Google: sign-in, alerts and payments.</li>
      </ul>
      <p>These providers may process data outside your country.</p>

      <h2>Young players</h2>
      <p>CricCoach is for players of all ages. When a player is under 18, the app asks a parent or guardian to agree before the account is used, and a parent or guardian sets up the account for players under 13. If you are a parent and think your child has used CricCoach without your agreement, email {mail} and we will delete the account.</p>

      <h2>How long we keep it</h2>
      <p>We keep your videos, results and notes while you have an account, so your progress builds over time. When you delete your account, we delete your videos, frames, results and notes. Backups and logs clear on their normal cycle.</p>

      <h2>Your choices</h2>
      <ul>
        <li><b>Delete your account:</b> in the app, go to Profile and delete your account. This deletes your videos and everything made from them.</li>
        <li><b>Disconnect from a coach:</b> they will no longer see new shots.</li>
        <li><b>Turn off alerts</b> in your phone’s settings.</li>
        <li><b>Ask us</b> for a copy of your data, to correct it, or to delete it: email {mail}.</li>
      </ul>

      <h2>Keeping it safe</h2>
      <p>Your data travels encrypted, access is limited to the people who need it, and each player can only open their own shots (and their coach can open only their players’ shots).</p>

      <h2>Changes</h2>
      <p>If we change this page in a way that matters, we will update the date at the top and tell you in the app.</p>

      <h2>Contact</h2>
      <p>Altrun Sports LLC, {mail}. See also our <Link href="/terms">Terms</Link> and <Link href="/support">Support</Link> pages.</p>
    </DocPage>
  );
}
