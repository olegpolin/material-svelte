export type Project = { name: string; team: string; owner: string; progress: number };

export const projects: Project[] = [
  { name: 'New checkout', team: 'Payments', owner: 'Mira Okafor', progress: 72 },
  { name: 'Search in the app', team: 'Mobile', owner: 'Leo Brandt', progress: 100 },
  { name: 'Dark theme', team: 'Design', owner: 'Yuki Tanabe', progress: 100 },
  { name: 'Faster start', team: 'Mobile', owner: 'Tom Ferreira', progress: 45 },
  { name: 'Refund flow', team: 'Payments', owner: 'Sana Iqbal', progress: 18 },
  { name: 'Icon refresh', team: 'Design', owner: 'Yuki Tanabe', progress: 64 },
  { name: 'Offline mode', team: 'Mobile', owner: 'Leo Brandt', progress: 30 },
  { name: 'Help center', team: 'Support', owner: 'Ida Lindqvist', progress: 100 },
  { name: 'Invoice export', team: 'Payments', owner: 'Omar Haddad', progress: 88 },
  { name: 'Onboarding', team: 'Design', owner: 'Mira Okafor', progress: 52 },
  { name: 'Status page', team: 'Support', owner: 'Ida Lindqvist', progress: 9 },
  { name: 'Team accounts', team: 'Platform', owner: 'Nora Weiss', progress: 37 },
  { name: 'Audit log', team: 'Platform', owner: 'Nora Weiss', progress: 100 },
  { name: 'Webhooks', team: 'Platform', owner: 'Omar Haddad', progress: 81 },
  { name: 'Chat widget', team: 'Support', owner: 'Tom Ferreira', progress: 26 },
  { name: 'Currency display', team: 'Payments', owner: 'Sana Iqbal', progress: 95 },
];

/** Visitors on desktop and mobile, one pair for each day since April 1. */
// oxfmt-ignore
const days = [
  [222, 150], [97, 180], [167, 120], [242, 260], [373, 290], [301, 340], [245, 180], [409, 320], [59, 110], [261, 190],
  [327, 350], [292, 210], [342, 380], [137, 220], [120, 170], [138, 190], [446, 360], [364, 410], [243, 180], [89, 150],
  [137, 200], [224, 170], [138, 230], [387, 290], [215, 250], [75, 130], [383, 420], [122, 180], [315, 240], [454, 380],
  [165, 220], [293, 310], [247, 190], [385, 420], [481, 390], [498, 520], [388, 300], [149, 210], [227, 180], [293, 330],
  [335, 270], [197, 240], [197, 160], [448, 490], [473, 380], [338, 400], [499, 420], [315, 350], [235, 180], [177, 230],
  [82, 140], [81, 120], [252, 290], [294, 220], [201, 250], [213, 170], [420, 460], [233, 190], [78, 130], [340, 280],
  [178, 230], [178, 200], [470, 410], [103, 160], [439, 380], [88, 140], [294, 250], [323, 370], [385, 320], [438, 480],
  [155, 200], [92, 150], [492, 420], [81, 130], [426, 380], [307, 350], [371, 310], [475, 520], [107, 170], [341, 290],
  [408, 450], [169, 210], [317, 270], [480, 530], [132, 180], [141, 190], [434, 380], [448, 490], [149, 200], [103, 160],
  [446, 400]
];

export const visitors = days.map(([desktop, mobile], index) => ({
  date: new Date(Date.UTC(2026, 3, 1 + index)),
  desktop,
  mobile,
}));
