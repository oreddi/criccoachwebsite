import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_EMAIL, DocPage } from '@/components/SiteChrome';

export const metadata: Metadata = {
  title: 'Terms – CricCoach',
  description: 'The terms for using the CricCoach app and coach website.',
};

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function Terms() {
  return (
    <DocPage title="Terms" updated="16 December 2026">
      <p>These terms cover your use of the CricCoach app, the coach website and this website, made by Altrun Sports LLC (“we”). By using CricCoach you agree to them. Please also read our <Link href="/privacy">Privacy</Link> page.</p>

      <h2>Your account</h2>
      <ul>
        <li>Keep your sign-in safe; you are responsible for what happens in your account.</li>
        <li>Give true details, including your age range.</li>
        <li>Players under 18 need a parent’s or guardian’s agreement, and a parent or guardian sets up the account for players under 13.</li>
      </ul>

      <h2>Your videos</h2>
      <ul>
        <li>Your videos stay yours. You let us store and process them only to run CricCoach for you: to analyse them, show you the results, and share them with a coach you connect to.</li>
        <li>Only upload videos you have the right to use. If other people can be seen, make sure they (or their parent or guardian) are happy to be filmed.</li>
        <li>Do not upload anything unlawful, harmful or unrelated to cricket training.</li>
      </ul>

      <h2>Scores and notes are guidance</h2>
      <p>Scores, frames and notes come from an automatic check of your video. They are training guidance, not a coach’s judgement, and they can be wrong, especially when the filming tips are not followed. Train sensibly, warm up, use proper protective kit and stop if something hurts.</p>

      <h2>Coaches</h2>
      <p>If you connect with a coach, they can see your shots and send you notes. Coaches are independent and responsible for their own advice. You can disconnect at any time in the app.</p>

      <h2>Plans and payments</h2>
      <ul>
        <li>The Free plan includes 3 videos a month. Paid plans (Basic and Pro) include more videos each month.</li>
        <li>Paid plans are bought in the app and billed by Apple. They renew monthly until you cancel.</li>
        <li>Cancel any time in your Apple ID subscription settings; the plan stays active until the end of the period you paid for. Refunds are handled by Apple under its rules.</li>
      </ul>

      <h2>Fair use</h2>
      <p>Do not try to break, copy, reverse-engineer or overload CricCoach, or access other people’s accounts or shots. We may suspend accounts that break these terms.</p>

      <h2>Our part</h2>
      <p>We work to keep CricCoach running well, but we provide it “as is” and cannot promise it will always be available or error-free. As far as the law allows, we are not liable for indirect losses from using it. Nothing in these terms limits rights you have by law.</p>

      <h2>Ending</h2>
      <p>You can stop using CricCoach and delete your account in the app at any time. We may change or stop the service, and we will give notice in the app where we reasonably can.</p>

      <h2>Changes</h2>
      <p>If we change these terms in a way that matters, we will update the date at the top and tell you in the app.</p>

      <h2>Contact</h2>
      <p>Questions about these terms: {mail}.</p>
    </DocPage>
  );
}
