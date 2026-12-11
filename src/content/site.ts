/* Every fact and line of copy the site repeats lives here, so prices, links and wording stay in one place.
   Rules: no reviews, ratings, user counts or timing claims; sample data is always labelled "Sample";
   the filming tips match the app's camera guide word for word and avoid camera-angle jargon that coaches read in opposite ways. */

export const LINKS = {
  support: 'https://admin-panel-criccoach.vercel.app/support',
  privacy: 'https://admin-panel-criccoach.vercel.app/privacy',
  terms: 'https://admin-panel-criccoach.vercel.app/terms',
  email: 'info@altrunsports.com',
};

export const STORE_CTA = 'Coming soon to the App Store';

export const NAV = [
  { href: '#how', label: 'How it works' },
  { href: '#analysis', label: 'Batting analysis' },
  { href: '#coaches', label: 'For coaches' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export type PoseKey = 'stance' | 'head' | 'trigger' | 'backlift' | 'footwork' | 'contact' | 'follow' | 'balance';
export type Tone = 'good' | 'okay' | 'work';

export type Moment = {
  n: number; name: string; pose: PoseKey; line: string;
  /** Sample result used by the app-screen mock-ups. No score means the moment is not shown. */
  score?: number; word: string; tone?: Tone; tip?: string; saw?: string; reason?: string;
};

export const MOMENTS: Moment[] = [
  { n: 1, name: 'Stance', pose: 'stance', line: 'See how you set up before the ball.', score: 4, word: 'Good', tone: 'good', tip: 'Feet shoulder-width apart, knees soft, weight on the balls of your feet.', saw: 'Feet about shoulder-width apart' },
  { n: 2, name: 'Head position', pose: 'head', line: 'See where your head is during the shot.', score: 4, word: 'Good', tone: 'good', tip: 'Eyes level and head still as the bowler runs in.', saw: 'Head level and still' },
  { n: 3, name: 'Trigger', pose: 'trigger', line: 'Look at your movement as the bowler approaches.', word: 'Not shown', reason: 'The video starts after this moment.' },
  { n: 4, name: 'Backlift', pose: 'backlift', line: 'See how you prepare the bat.', score: 3, word: 'Okay', tone: 'okay', tip: 'Lift the bat a little straighter as the bowler lets go.', saw: 'Bat lifted slightly towards the slips' },
  { n: 5, name: 'Footwork', pose: 'footwork', line: 'Look at how you move your feet.', score: 2, word: 'Work on this', tone: 'work', tip: 'Step your front foot closer to the line of the ball so your head stays over it.', saw: 'Front foot landed wide of the ball' },
  { n: 6, name: 'Contact', pose: 'contact', line: 'See the moment you play the ball.', score: 4, word: 'Good', tone: 'good', tip: 'Head over the ball and a high front elbow. Keep it up.', saw: 'Head over the ball at contact' },
  { n: 7, name: 'Follow-through', pose: 'follow', line: 'Look at how your bat moves after contact.', score: 4, word: 'Good', tone: 'good', tip: 'Hands finish high and the bat follows the line of the ball.', saw: 'Hands finished high' },
  { n: 8, name: 'Balance', pose: 'balance', line: 'See how you finish the shot.', score: 3, word: 'Okay', tone: 'okay', tip: 'Hold your finish for a moment, with your weight forward.', saw: 'Weight moved back after the shot' },
];

export const TREND = [2.6, 2.8, 2.7, 3.0, 3.1, 3.0, 3.4, 3.5, 3.8];
export const SESSIONS: [string, string, number][] = [['Cover drive', 'Today', 3.8], ['Straight drive', 'Tue', 3.5], ['Pull shot', 'Sun', 3.1]];
export const COACH_NOTE = 'Keep your head steady as you move into the shot.';

export const FILMING_TIPS: [string, string][] = [
  ['One ball, one shot', 'Start recording as the bowler starts to run in, and stop about 2 seconds after the shot.'],
  ['Hold your phone steady', 'Hold the phone sideways and keep it still (lean it on something or use a stand). Use normal video, not slow-motion.'],
  ['Get the right position', 'Put the phone at hip height, about 3 to 5 metres away, level with the batter and to one side. Behind the bowler or the wicketkeeper also works.'],
  ['Keep everything in view', 'Keep the full body and bat in view, head to toe, with room above for the backlift. The batter should fill at least a third of the screen height.'],
  ['Check the light', 'Keep the light behind the phone and only the batter in the picture. Use a bright ball.'],
];

export const PLANS = [
  { name: 'Free', price: '$0', per: '', videos: '3 videos a month' },
  { name: 'Basic', price: '$4.99', per: 'a month', videos: '10 videos a month', recommended: true },
  { name: 'Pro', price: '$9.99', per: 'a month', videos: '30 videos a month' },
];
export const PLAN_INCLUDES = ['Scores', 'Moment photos', 'Tips', 'Coach notes'];
export const BILLING = 'Paid plans are bought in the app, billed by Apple, renew monthly, and can be cancelled any time.';

export const FAQ: [string, string][] = [
  ['Who is CricCoach for?', 'CricCoach is for cricketers of all ages, from juniors to adults, and their coaches. Players under 13 need a parent or guardian to set up their account.'],
  ['How accurate are the scores?', "The scores come from an automatic check of the video and are training guidance, not a coach's judgement. Results work best with a steady phone, the whole batter in view and one shot per video. Unclear moments show ‘Not shown’."],
  ['Can I include more than one shot in a video?', 'Film one shot per video. Several shots give a less reliable result.'],
  ['How does my coach see my shots?', "Enter your coach's code. Your coach uses the coach website and sends written or voice notes."],
  ['What happens to my videos?', 'They are used to check your batting and shown to you and your connected coach. Your account and its data can be deleted from the Profile screen.'],
  ['How do I cancel?', "In the app, go to Profile, then Subscription, then ‘Manage subscription’ at the bottom of the Plans screen. This opens Apple's subscriptions page. Cancel at least 24 hours before renewal. Deleting the CricCoach account does not cancel the plan."],
  ['Which phones are supported?', 'CricCoach is iPhone-first and will be available on the App Store.'],
];
