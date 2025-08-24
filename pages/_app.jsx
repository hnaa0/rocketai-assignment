import "../styles/globals.css";
import { Hahmlet, Zen_Antique } from "next/font/google";

const hahmlet = Hahmlet({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  fallback: ["system-ui"],
});

export const zenAntique = Zen_Antique({
  subsets: ["latin"],
  weight: ["400"],
  fallback: ["system-ui"],
});

export default function App({ Component, pageProps }) {
  return (
    <main className={`${hahmlet.className}`}>
      <Component {...pageProps} />
    </main>
  );
}
