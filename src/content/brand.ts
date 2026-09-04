import { site } from "@/content/site";

export const brand = {
  introTitle: "Where American-inspired living meets fifty hectares of green",
  introSubtitle: `A short drive from Metro Manila, The Greenery is a nature retreat in Baliwag: landscaped grounds, American-inspired architecture, villas and hotel rooms, an infinity pool, and kitchens that move from Filipino cooking to Italian, Japanese, and Chinese tables. Founded in ${site.founded} as an events place, it grew into the hotel and resort guests use for rest, gatherings, and team days. ${site.travelTime}.`,

  diningTeaserTitle: "Filipino and international tables",
  diningTeaserSubtitle:
    "Day diners are welcome. Overnight guests take breakfast at Verdure. Italian, Japanese, and Chinese kitchens sit on the same estate as local plates — inquire for hours and private dining.",

  eventsTeaserTitle: "Celebrate among the trees",
  eventsTeaserBody:
    "Gardens, a pavilion, a country barn, and a floating gazebo — for weddings, birthdays, anniversaries, and corporate days. Dates, rates, and availability are confirmed only after you inquire. We do not take walk-ins or payments online.",

  aboutHeadline: "A fifty-hectare American-inspired estate in Baliwag",
  aboutBody: `The Greenery Hotel and Resort sits in Sabang, Baliwag — a short drive from Metro Manila, yet set among lawns, water, and trees. Guests come for rest as much as for events: hotel rooms and private villas, an infinity pool with a view of the grounds, and landmarks such as the lighthouse, watch tower, and floating gazebo.`,
  aboutGrounds:
    "The approach is green first: landscaped paths, gardens, and still water. Walk the estate, sit by the pool, or look out from the lighthouse. The scale of the land is the point — a pause from the city without leaving Luzon.",
  aboutStays:
    "Stays range from hotel rooms to more private villas. Rooms are prepared with the comforts guests expect — air-conditioning, television, Wi-Fi — and overnight guests share the estate: breakfast, pool, and the grounds. Cooking and outside food are not allowed; dine on site or use the minimart.",
  aboutDining:
    "Three restaurants cover Italian, Japanese, and Chinese cooking, with Filipino hospitality around the table. Day visitors may dine; staying guests take breakfast at Verdure. The lake offers boating and, when arranged, speedboat or jet ski. The open garden is used for team building and unhurried walks.",
  aboutFounders: `The Greenery was founded by ${site.founders.couple}. What is now lawn and water began as a garments and textile site; early plans were drawn on whatever paper — even sacks — was at hand. Rolando F. Salvador, former Mayor of Baliwag, is remembered locally for work on the town’s growth and tourism. Evelyn C. Salvador has been his partner in building the estate as a place of hospitality. Their daughter, ${site.founders.president}, serves as President.`,
  aboutStewardship:
    "The estate aims to sit lightly on the land: energy conservation, careful waste handling, and materials chosen with the grounds in mind. It is a working resort, not a manifesto — green because that is the character of the place.",
  aboutClose:
    "Whether you are planning a weekend, a family stay, or a gathering, inquire first. Our team confirms dates and rates by email or phone. Follow The Greenery on Facebook for photographs and updates from the grounds.",

  houseRules: [
    "Walk-ins are not allowed. Please reserve at least two to three days before your target date.",
    `Check-in is ${site.checkIn}. Check-out is ${site.checkOut}.`,
    "Cooking and bringing food from outside are not allowed. Dine at Verdure, Matsuri, Fortune, or the minimart.",
    "Children six years old and below stay free, maximum of two free children per transaction.",
    "Guests seven years old and above are charged the regular extra-person rate where applicable.",
    "A 20% discount applies for seniors and PWD, as qualified.",
    "Published rates are VAT exclusive and confirmed only after inquiry. We do not take payments on this website.",
    "Pets are not allowed on staycations.",
  ].join("\n"),

  gettingHereCar: [
    "Take NLEX north from Metro Manila.",
    "Exit toward Balagtas, then continue on the Plaridel Bypass Road.",
    "Make your way to Brgy. Sabang and Rio Vista Subdivision.",
    `Arrive at ${site.address.line1}.`,
  ].join("\n"),
  gettingHereTransit:
    "Ride a Baliwag Transit bus bound for Baliuag. From the town proper, take a tricycle to Rio Vista Subdivision / The Greenery. Exact turns change with roadworks — use the map pin for live navigation.",
} as const;
