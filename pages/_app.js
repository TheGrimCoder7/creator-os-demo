import { Manrope, Space_Grotesk } from "next/font/google";

import AICopilotPanel from "@/components/system/AICopilotPanel";
import { AppStateProvider } from "@/components/system/AppStateProvider";
import "@/styles/globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space"
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${manrope.variable} ${spaceGrotesk.variable}`}>
      <AppStateProvider>
        <Component {...pageProps} />
        <AICopilotPanel />
      </AppStateProvider>
    </div>
  );
}
