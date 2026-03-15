'use client';

import { createTheme, alpha } from "@mui/material/styles";
import {responsiveFontSizes} from "@mui/material";

declare module "@mui/material/styles" {
    interface Palette {
        club: {
            ember: string;
            ash: string;
            steel: string;
        };
    }
    interface PaletteOptions {
        club?: {
            ember?: string;
            ash?: string;
            steel?: string;
        };
    }
}

const RAW = {
    bloodRed:    "#CC1100",
    deepRed:     "#991000",
    ember:       "#E65000",
    black:       "#0A0A0A",
    nearBlack:   "#0F0D0C",
    dark:        "#141210",
    darkPaper:   "#1C1A18",
    border:      "#2A2420",
    borderMid:   "#3D3028",
    ash:         "#6B5F57",
    muted:       "#8A7F75",
    offWhite:    "#F0EAE0",
    warmWhite:   "#C0B0A8",
} as const;

const theme = createTheme({
    // ── Palette ───────────────────────────────────────────────────────────────
    palette: {
        mode: "dark",

        primary: {
            main:         RAW.bloodRed,
            light:        "#E52200",
            dark:         RAW.deepRed,
            contrastText: RAW.offWhite,
        },

        secondary: {
            main:         RAW.ember,
            light:        "#FF7722",
            dark:         "#B34000",
            contrastText: RAW.black,
        },

        error: {
            main:         "#FF2D00",
            contrastText: RAW.offWhite,
        },

        warning: {
            main:         "#F0A000",
            contrastText: RAW.black,
        },

        info: {
            main:         "#7090C0",
            contrastText: RAW.offWhite,
        },

        success: {
            main:         "#408050",
            contrastText: RAW.offWhite,
        },

        background: {
            default: RAW.black,
            paper:   RAW.dark,
        },

        text: {
            primary:   RAW.offWhite,
            secondary: RAW.muted,
            disabled:  RAW.ash,
        },

        divider: RAW.border,

        action: {
            hover:           alpha(RAW.bloodRed, 0.08),
            selected:        alpha(RAW.bloodRed, 0.14),
            disabledBackground: alpha(RAW.offWhite, 0.06),
            disabled:        RAW.ash,
        },

        // Custom club tokens
        club: {
            ember: RAW.ember,
            ash:   RAW.ash,
            steel: RAW.darkPaper,
        },
    },

    // ── Typography ────────────────────────────────────────────────────────────
    typography: {
        fontFamily: "var(--font-barlow), 'Helvetica Neue', Arial, sans-serif",

        h1: {
            fontFamily:    "var(--font-barlow-condensed), sans-serif",
            fontWeight:    800,
            fontSize:      "3.5rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            lineHeight:    1,
        },
        h2: {
            fontFamily:    "var(--font-barlow-condensed), sans-serif",
            fontWeight:    700,
            fontSize:      "2.5rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            lineHeight:    1.1,
        },
        h3: {
            fontFamily:    "var(--font-barlow-condensed), sans-serif",
            fontWeight:    700,
            fontSize:      "2rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
        },
        h4: {
            fontFamily:    "var(--font-barlow-condensed), sans-serif",
            fontWeight:    600,
            fontSize:      "1.6rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
        },
        h5: {
            fontFamily:    "var(--font-barlow-condensed), sans-serif",
            fontWeight:    600,
            fontSize:      "1.25rem",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
        },
        h6: {
            fontFamily:    "var(--font-barlow-condensed), sans-serif",
            fontWeight:    600,
            fontSize:      "1.1rem",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
        },
        subtitle1: {
            fontFamily:    "var(--font-ibm-plex-mono), monospace",
            fontSize:      "0.8rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color:         RAW.ash,
        },
        subtitle2: {
            fontFamily:    "var(--font-ibm-plex-mono), monospace",
            fontSize:      "0.7rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color:         RAW.ash,
        },
        body1: {
            fontSize:   "0.95rem",
            lineHeight: 1.7,
            color:      RAW.warmWhite,
        },
        body2: {
            fontSize:   "0.85rem",
            lineHeight: 1.6,
            color:      RAW.muted,
        },
        caption: {
            fontFamily:    "var(--font-ibm-plex-mono), monospace",
            fontSize:      "0.7rem",
            letterSpacing: "0.1em",
            color:         RAW.ash,
        },
        overline: {
            fontFamily:    "var(--font-ibm-plex-mono), monospace",
            fontSize:      "0.65rem",
            letterSpacing: "0.2em",
            color:         RAW.bloodRed,
            fontWeight:    500,
        },
        button: {
            fontFamily:    "var(--font-barlow-condensed), sans-serif",
            fontWeight:    700,
            fontSize:      "0.9rem",
            letterSpacing: "0.12em",
        },
    },

    // ── Shape ─────────────────────────────────────────────────────────────────
    shape: {
        borderRadius: 2, // Sharp, industrial edges
    },

    // ── Component Overrides ───────────────────────────────────────────────────
    components: {

        // Button
        MuiButton: {
            defaultProps: {
                disableElevation: true,
            },
            styleOverrides: {
                root: {
                    borderRadius:  2,
                    padding:       "9px 22px",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    transition:    "all 0.15s ease",
                },
                contained: {
                    background: RAW.bloodRed,
                    color:      RAW.offWhite,
                    "&:hover": {
                        background: "#E01200",
                        boxShadow:  `0 0 20px ${alpha(RAW.bloodRed, 0.4)}`,
                    },
                },
                containedSecondary: {
                    background: RAW.ember,
                    color:      RAW.black,
                    "&:hover": {
                        background: "#FF6010",
                        boxShadow:  `0 0 20px ${alpha(RAW.ember, 0.35)}`,
                    },
                },
                outlined: {
                    borderColor: RAW.bloodRed,
                    color:       RAW.bloodRed,
                    borderWidth: "1.5px",
                    "&:hover": {
                        borderWidth:     "1.5px",
                        borderColor:     RAW.bloodRed,
                        backgroundColor: alpha(RAW.bloodRed, 0.1),
                    },
                },
                text: {
                    color: RAW.muted,
                    "&:hover": {
                        color:           RAW.offWhite,
                        backgroundColor: alpha(RAW.offWhite, 0.05),
                    },
                },
            },
        },

        // Card
        MuiCard: {
            styleOverrides: {
                root: {
                    background:   RAW.dark,
                    border:       `1px solid ${RAW.border}`,
                    borderTop:    `2px solid ${RAW.bloodRed}`,
                    borderRadius: 2,
                    boxShadow:    "none",
                },
            },
        },

        MuiCardContent: {
            styleOverrides: {
                root: {
                    padding: "16px 18px",
                    "&:last-child": { paddingBottom: 16 },
                },
            },
        },

        // Paper
        MuiPaper: {
            styleOverrides: {
                root: {
                    background:  RAW.dark,
                    border:      `1px solid ${RAW.border}`,
                    borderRadius: 2,
                    backgroundImage: "none",
                },
                elevation1: { boxShadow: "none" },
                elevation2: { boxShadow: `0 4px 24px ${alpha(RAW.black, 0.8)}` },
            },
        },

        // AppBar
        MuiAppBar: {
            styleOverrides: {
                root: {
                    background:  RAW.nearBlack,
                    borderBottom: `2px solid ${RAW.bloodRed}`,
                    boxShadow:   "none",
                },
            },
        },

        // Chip
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius:  2,
                    fontFamily:    "var(--font-ibm-plex-mono), monospace",
                    fontSize:      "0.65rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    height:        26,
                },
                colorPrimary: {
                    background:  alpha(RAW.bloodRed, 0.15),
                    color:       RAW.bloodRed,
                    border:      `1px solid ${alpha(RAW.bloodRed, 0.3)}`,
                },
                colorSecondary: {
                    background:  alpha(RAW.ember, 0.15),
                    color:       RAW.ember,
                    border:      `1px solid ${alpha(RAW.ember, 0.3)}`,
                },
            },
        },

        // TextField / Input
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: 2,
                    "& .MuiOutlinedInput-notchedOutline": {
                        borderColor:  RAW.border,
                        borderWidth:  "1px",
                        transition:   "border-color 0.15s",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: RAW.borderMid,
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: RAW.bloodRed,
                        borderWidth: "2px",
                    },
                },
                input: {
                    color: RAW.offWhite,
                    "&::placeholder": { color: RAW.ash, opacity: 1 },
                },
            },
        },

        MuiInputLabel: {
            styleOverrides: {
                root: {
                    fontFamily:    "var(--font-ibm-plex-mono), monospace",
                    fontSize:      "0.7rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color:         RAW.ash,
                    "&.Mui-focused": { color: RAW.bloodRed },
                },
            },
        },

        // Divider
        MuiDivider: {
            styleOverrides: {
                root: {
                    borderColor: RAW.border,
                },
            },
        },

        // Table
        MuiTableHead: {
            styleOverrides: {
                root: {
                    "& .MuiTableCell-head": {
                        background:    RAW.nearBlack,
                        fontFamily:    "var(--font-ibm-plex-mono), monospace",
                        fontSize:      "0.65rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color:         RAW.ash,
                        borderBottom:  `2px solid ${RAW.border}`,
                    },
                },
            },
        },

        MuiTableBody: {
            styleOverrides: {
                root: {
                    "& .MuiTableRow-root": {
                        "&:hover": {
                            background: alpha(RAW.bloodRed, 0.05),
                        },
                    },
                    "& .MuiTableCell-body": {
                        borderBottom: `1px solid ${RAW.border}`,
                        color:        RAW.warmWhite,
                        fontSize:     "0.875rem",
                    },
                },
            },
        },

        // List
        MuiListItem: {
            styleOverrides: {
                root: {
                    "&:hover": {
                        background: alpha(RAW.bloodRed, 0.07),
                    },
                },
            },
        },

        // Linear Progress
        MuiLinearProgress: {
            styleOverrides: {
                root: {
                    borderRadius: 1,
                    height:       4,
                    background:   RAW.border,
                },
                bar: {
                    background: `linear-gradient(90deg, ${RAW.bloodRed}, ${RAW.ember})`,
                    borderRadius: 1,
                },
            },
        },

        // Tooltip
        MuiTooltip: {
            styleOverrides: {
                tooltip: {
                    background:    RAW.darkPaper,
                    border:        `1px solid ${RAW.border}`,
                    borderRadius:  2,
                    fontFamily:    "var(--font-ibm-plex-mono), monospace",
                    fontSize:      "0.68rem",
                    letterSpacing: "0.06em",
                    color:         RAW.offWhite,
                },
                arrow: {
                    color: RAW.darkPaper,
                },
            },
        },

        // Alert
        MuiAlert: {
            styleOverrides: {
                root: {
                    borderRadius: 2,
                    borderLeft:   `3px solid`,
                },
                standardError: {
                    background:  alpha(RAW.bloodRed, 0.1),
                    borderColor: RAW.bloodRed,
                    color:       "#F0A090",
                },
                standardWarning: {
                    background:  alpha(RAW.ember, 0.1),
                    borderColor: RAW.ember,
                    color:       "#F0C080",
                },
            },
        },

        // Switch
        MuiSwitch: {
            styleOverrides: {
                root: {
                    "& .MuiSwitch-thumb": {
                        color: RAW.muted,
                    },
                    "& .MuiSwitch-track": {
                        background: RAW.border,
                    },
                },
                switchBase: {
                    "&.Mui-checked": {
                        "& .MuiSwitch-thumb": { color: RAW.bloodRed },
                        "& + .MuiSwitch-track": {
                            background: alpha(RAW.bloodRed, 0.4),
                        },
                    },
                },
            },
        },

        // Badge
        MuiBadge: {
            styleOverrides: {
                badge: {
                    fontFamily:    "var(--font-ibm-plex-mono), monospace",
                    fontSize:      "0.6rem",
                    fontWeight:    500,
                    borderRadius:  2,
                    padding:       "0 5px",
                    minWidth:      18,
                    height:        18,
                },
            },
        },

        // Tabs
        MuiTab: {
            styleOverrides: {
                root: {
                    fontFamily:    "var(--font-barlow-condensed), sans-serif",
                    fontWeight:    700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    fontSize:      "0.85rem",
                    color:         RAW.ash,
                    "&.Mui-selected": { color: RAW.offWhite },
                },
            },
        },

        MuiTabs: {
            styleOverrides: {
                indicator: {
                    background: RAW.bloodRed,
                    height:     2,
                },
            },
        },

        // Fab
        MuiFab: {
            styleOverrides: {
                root: {
                    borderRadius: 2,
                    background:   RAW.bloodRed,
                    color:        RAW.offWhite,
                    "&:hover": {
                        background: "#E01200",
                        boxShadow:  `0 0 24px ${alpha(RAW.bloodRed, 0.5)}`,
                    },
                },
            },
        },

        // Skeleton
        MuiSkeleton: {
            styleOverrides: {
                root: {
                    background: RAW.border,
                    "&::after": {
                        background: `linear-gradient(90deg, transparent, ${alpha(RAW.borderMid, 0.5)}, transparent)`,
                    },
                },
            },
        },

    }, // end components
});

export default responsiveFontSizes(theme);
