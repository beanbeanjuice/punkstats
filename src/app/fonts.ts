import { Barlow_Condensed } from "next/font/google";
import { Barlow } from "next/font/google";
import { IBM_Plex_Mono } from "next/font/google";

//@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&display=swap');
export const barlowCondensed = Barlow_Condensed(
    {
        weight: ["600", "700", "800"],
        subsets: ['latin'],
        variable: '--font-barlow-condensed',
    }
);

//@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@400;500&display=swap');
export const barlow = Barlow(
    {
        weight: ["400", "500"],
        subsets: ['latin'],
        variable: '--font-barlow',
    }
);

//@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap');
export const ibmPlexMono = IBM_Plex_Mono(
    {
        weight: ["400", "500"],
        subsets: ['latin'],
        variable: '--font-ibm-plex-mono',
    }
);
