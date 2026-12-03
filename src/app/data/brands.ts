export interface Brand {
  id: string;
  name: string;
  logo: string;
  rating: number;
  bonus: string;
  url: string;
  isMobile: boolean;
  votes: number;
}

export const brands: Brand[] = [
  // {
  //   id: "grosvenor-casinos",
  //   name: "Grosvenor Casinos",
  //   logo: "/logos/grosvenor.png", // Path as found in /public/logos/
  //   rating: 10.0,
  //   bonus: "£40 Bonus + 100 Free Spins When You Deposit £20",
  //   url: "https://ads.grosvenorcasinos.com/redirect.aspx?pid=1917562&bid=4892&clickid=",
  //   isMobile: true,
  //   votes: 2450,
  // },
  {
    id: "grand-ivy",
    name: "GrandIvy",
    logo: "/logos/grandivy.webp",
    rating: 9.8,
    bonus: "Get a 100% up to £100 Match Bonus on your first deposit",
    url: "https://media1.casimbaaff.com/redirect.aspx?pid=55684&lpid=319&bid=1747&subid=sports-GrandLvy-UK01SG&clickid=",
    isMobile: true,
    votes: 1820,
  },
  // {
  //   id: "gg-poker",
  //   name: "GG Poker",
  //   logo: "/logos/ggpoker.png",
  //   rating: 9.6,
  //   bonus: "100% matched deposit up to $600!",
  //   url: "https://click.ggpartners.com/?serial=10614&creative_id=75&anid=",
  //   isMobile: false,
  //   votes: 1540,
  // },
  // {
  //   id: "rialto-casino",
  //   name: "Rialto Casino",
  //   logo: "/logos/rialto.avif",
  //   rating: 9.4,
  //   bonus: "Enjoy 100 Free Spins When You Spend £10",
  //   url: "https://nr.rialtocasino.com/redirect.aspx?pid=1917562&bid=4875&clickid=",
  //   isMobile: true,
  //   votes: 1290,
  // },
  {
    id: "casimba",
    name: "Casimba",
    logo: "/logos/casimba.svg",
    rating: 9.2,
    bonus: "Get a 100% up to £100 Match Bonus on your first deposit",
    url: "https://media1.casimbaaff.com/redirect.aspx?pid=55686&lpid=320&bid=1748&subid=sports-Casimba-UK01SG&clickid=",
    isMobile: false,
    votes: 1100,
  },
];
