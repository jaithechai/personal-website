import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./board.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--pb-f-display",
  display: "swap",
});
const geist = Geist({ subsets: ["latin"], variable: "--pb-f-body", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--pb-f-mono", display: "swap" });

// Runs before first paint so a repeat visit never flashes the preloader or waits to draw the traces.
const SKIP_PRELOADER = `if(sessionStorage.getItem("pb-seen"))document.head.insertAdjacentHTML("beforeend","<style>.pb-pre{display:none}.pb-draw{animation-delay:0s!important}</style>")`;

export default function BoardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${archivo.variable} ${geist.variable} ${geistMono.variable} pb-fonts`}>
      <script dangerouslySetInnerHTML={{ __html: SKIP_PRELOADER }} />
      {children}
    </div>
  );
}
