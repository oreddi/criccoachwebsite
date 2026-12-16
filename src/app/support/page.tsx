import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_EMAIL, DocPage } from '@/components/SiteChrome';

export const metadata: Metadata = {
  title: 'Support – CricCoach',
  description: 'Help with filming, scores, coaches, plans and your account, and how to contact the CricCoach team.',
};

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function Support() {
  return (
    <DocPage title="Support">
      <div className="card">
        <p><b>Contact us:</b> {mail}</p>
        <p>Tell us what happened, which phone you use, and roughly when. If it is about one shot, the date and time of the video helps.</p>
      </div>

      <h2>My scores look wrong</h2>
      <p>Most wrong scores come from the filming. Film one ball and one shot, with the phone held still at hip height, 3 to 5 metres away, level with the batter and to one side (behind the bowler or wicketkeeper also works). Keep the batter’s full body and bat in view, and the light behind the phone. See the <Link href="/#filming">filming tips</Link>.</p>
      <p>If a checkpoint shows ‘Not shown’, the app could not see that moment clearly, so it does not guess.</p>

      <h2>My video is still being analysed</h2>
      <p>Analysis can take a few minutes, and the app tells you when your shot is ready. If a shot has not finished after an hour, email us.</p>

      <h2>Connecting to a coach</h2>
      <p>Ask your coach for their coach code and enter it in the app. Your coach then sees your shots on the coach website and can leave written or voice notes. You can disconnect in your Profile.</p>

      <h2>Plans and cancelling</h2>
      <p>Free includes 3 videos a month, Basic 10 and Pro 30. Paid plans are billed by Apple and renew monthly. To cancel, open Settings on your iPhone, tap your name, then Subscriptions, and choose CricCoach. Refunds are handled by Apple.</p>

      <h2>Deleting your account</h2>
      <p>In the app, go to Profile and delete your account. This deletes your videos, frames, results and notes. If you cannot open the app, email {mail} from the address you signed up with.</p>

      <h2>Young players and parents</h2>
      <p>Players under 18 need a parent’s or guardian’s agreement, and a parent or guardian sets up the account for players under 13. Parents can email us at any time to ask about or delete a child’s account. See <Link href="/privacy">Privacy</Link>.</p>
    </DocPage>
  );
}
