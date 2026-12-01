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
  {
    id: "platform-one",
    name: "Platform One",
    logo: "/logos/platform1.svg",
    rating: 10.0,
    bonus: "100% Match Bonus up to £500",
    url: "https://example.com/click?platform=1&clickid=",
    isMobile: true,
    votes: 1250,
  },
  {
    id: "platform-two",
    name: "Platform Two",
    logo: "/logos/platform2.svg",
    rating: 9.8,
    bonus: "Bet £10 Get £30 in Free Bets",
    url: "https://example.com/click?platform=2&clickid=",
    isMobile: true,
    votes: 980,
  },
  {
    id: "platform-three",
    name: "Platform Three",
    logo: "/logos/platform3.svg",
    rating: 9.6,
    bonus: "Up to 200 Free Spins on First Deposit",
    url: "https://example.com/click?platform=3&clickid=",
    isMobile: false,
    votes: 850,
  },
  {
    id: "platform-four",
    name: "Platform Four",
    logo: "/logos/platform4.svg",
    rating: 9.4,
    bonus: "50% Cashback on First Week Losses",
    url: "https://example.com/click?platform=4&clickid=",
    isMobile: true,
    votes: 720,
  },
  {
    id: "platform-five",
    name: "Platform Five",
    logo: "/logos/platform5.svg",
    rating: 9.2,
    bonus: "£10 No Deposit Bonus",
    url: "https://example.com/click?platform=5&clickid=",
    isMobile: false,
    votes: 610,
  },
];
