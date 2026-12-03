// Case studies for /work/<slug>.
// Anything written as [FILL: ...] is a placeholder: it shows highlighted on the site
// until you replace it with the real fact.

export type CaseStudy = {
  slug: string;
  name: string;
  subtitle: string;
  role: string;
  image?: string;
  imageAlt: string;
  links: { label: string; href: string }[];
  contribution: string[];
  glance: { label: string; value: string }[];
  decisions: { title: string; body: string }[];
  results: string[];
  next: string;
  credit: { text: string; href: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "stride",
    name: "Stride",
    subtitle: "A group motorcycle ride app: see every rider live and keep talking, even when the signal drops.",
    role: "iOS Developer · Apple Developer Academy @ BINUS",
    image: "/images/stride.jpg",
    imageAlt: "Four Stride screens in ride order: the whole group on one map, switching to offline mode, an off-route alert, and a shareable ride summary",
    links: [
      { label: "View on the App Store", href: "https://apps.apple.com/id/app/stride-touring-app/id6835531980" },
      { label: "Watch the campaign film", href: "https://youtu.be/rUDv4nMnWU0" },
    ],
    contribution: [
      "[FILL: the features you built, e.g. live location on the map, the group call, phone pairing, off-route and crash alerts, the Live Activity, the ride summary]",
      "[FILL: the frameworks you worked with from the stack: MapKit, Core Location, Wi-Fi Aware, Network, AVFoundation, ActivityKit, WidgetKit, App Intents]",
      "[FILL: your part in shipping, e.g. TestFlight builds, App Store submission, bug fixes after launch]",
      "[FILL: your part in the BSD–Anyer field test]",
    ],
    glance: [
      { label: "Team", value: "6 people, Team Sop Ayam" },
      { label: "Timeline", value: "Sep 2026 – present" },
      { label: "Platform", value: "iPhone, with a Live Activity on the Lock Screen and Dynamic Island" },
      { label: "Tools", value: "SwiftUI, Observation, MapKit, Core Location, Wi-Fi Aware, Network, AVFoundation, ActivityKit, WidgetKit, App Intents" },
      { label: "Status", value: "Live on the App Store" },
      { label: "Ranking", value: "Top 49, App Store [FILL: category] chart, [FILL: country]" },
    ],
    decisions: [
      {
        title: "Give the group roles: a road captain and a sweeper",
        body: "A touring group has a road captain who leads and a sweeper who rides last. Stride builds that in. The road captain owns the route and can edit it mid-ride, add or remove stops and end the tour; everyone else sees the route but cannot change it. While the road captain edits, navigation pauses for the whole group so nobody follows a stale route. Roles can be handed over on the road, for example when a new sweeper takes the last spot.",
      },
      {
        title: "Warn off-route riders automatically",
        body: "An early version asked a rider to open a menu, pick Send alert and choose a reason. That is too many steps on a moving motorcycle. The team replaced it with an automatic warning: the rider sees they are off route, and the rest of the group is told who drifted, by name. [FILL: how you detect off-route, e.g. distance from the route line and a threshold, and how the alert reaches the group]",
      },
      {
        title: "Keep the group call working without cellular",
        body: "Touring routes lose signal, so the group call cannot depend on it. When the connection drops, the app prompts riders to switch to offline mode, and the phones talk to each other directly over Wi-Fi Aware while riders stay close. That needs the phones paired before the ride, so Stride runs pairing as rounds at the start point: each rider shows a code or finds a teammate's iPhone, and a group of six pairs everyone in three rounds. [FILL: why Wi-Fi Aware over other options, and what you learned about range and battery]",
      },
      {
        title: "One alert pattern for every problem on the road",
        body: "Crashes, a rider going off route, losing the connection and coming back online all use the same card. It replaces the trip sheet at the bottom of the map, and its border color shows how serious it is. A rider only has to learn one place to look. An off-route alert goes to that rider, the road captain and the sweeper, not the whole group.",
      },
      {
        title: "Make navigation readable on a moving bike",
        body: "A touring organizer reviewed the navigation and flagged a dark screen and buttons too small to press with gloves on. The team moved turn instructions above the map, enlarged the voice controls on the side, put ETA and distance in the trip sheet, and added Light and Dark Mode. [FILL: your part in building this, or remove this decision if you did not work on it]",
      },
    ],
    results: [
      "Live on the App Store since 26 November 2026.",
      "Reached Top 49 on the App Store [FILL: category] chart in [FILL: country], [FILL: month/date].",
      "Field-tested on a 172 km ride from BSD to Anyer on 14–15 November 2026, with 8 riders on 4 motorcycles and a car, carrying 6 iPhones. The team left the planned route on purpose and put the iPhones in Airplane Mode. The off-route alert appeared, the app prompted riders to switch to offline mode, and riders could use the group call without cellular.",
      "The test covered 4 tricky situations: a rider left behind, a route change, lost internet and incoming calls.",
      "Shaped by 10 people outside the team: 8 interviews with community leaders, a touring organizer, riders, a motorcycle vlogger, a lecturer and a journalist, plus 2 riders from BSD Bikers who tried Stride on a Sunday ride on 22 November 2026.",
      "[FILL: any numbers you have, e.g. downloads, ratings, crash-free sessions]",
    ],
    next: "Fix what the field test exposed: an incoming phone call drops the rider from the group call, removing a stop loses the distance ridden before it, and offline mode drains the battery quickly.",
    credit: {
      text: "Design case study by Rahmandhika Putra Purwadi Wicaksono, lead product designer",
      href: "https://rahmandhika.com/work/stride",
    },
  },
  {
    slug: "meander",
    name: "Meander",
    subtitle: "An iPhone prototype that sends people on short quests to discover places and community events nearby.",
    role: "iOS & Backend Developer · Apple Developer Academy @ BINUS",
    image: "/images/meander.jpg",
    imageAlt: "Meander app screens",
    links: [],
    contribution: [
      "Built the backend in Go (Gin + GORM): REST APIs for location-based quests, event discovery and authentication.",
      "Designed a sequential quest system where each quest is completed with photo evidence.",
      "Built iOS features in SwiftUI, including the sign-in flow and joining events, wired to the backend.",
      "Ran product research to define target users, key features and success metrics.",
    ],
    glance: [
      { label: "Team", value: "6 people" },
      { label: "Timeline", value: "Jun – Jul 2026" },
      { label: "Platform", value: "iPhone + REST API" },
      { label: "Tools", value: "Swift, SwiftUI, Go, Gin, GORM" },
      { label: "Status", value: "Prototype, not released" },
      { label: "Research", value: "2 days of street interviews, 3 redesign rounds" },
    ],
    decisions: [
      {
        title: "Quests as a sequence, completed with a photo",
        body: "Each quest unlocks the next, and a quest only counts once the user submits a photo from the spot. That keeps people moving through a place instead of checking in from home. [FILL: how you stored progress and photos in the API, and why]",
      },
      {
        title: "Six quests became three",
        body: "Prototype feedback showed six quests felt like too much for one visit, so the team cut The Breeze BSD route to three and gave people time to explore between tasks. [FILL: what this changed on your side, e.g. making route length configurable instead of hard-coded]",
      },
    ],
    results: [
      "A working prototype: the iOS app talks to a Go API for quests, events and sign-in.",
      "The flow was tested with people on the street over two days of interviews, then revised over three redesign rounds.",
      "[FILL: how the project ended, e.g. demo day, feedback from mentors]",
    ],
    next: "[FILL: what you would build next, e.g. real photo verification, more routes, a public release]",
    credit: {
      text: "Design case study by Rahmandhika Putra Purwadi Wicaksono, design lead",
      href: "https://rahmandhika.com/work/meander",
    },
  },
];
