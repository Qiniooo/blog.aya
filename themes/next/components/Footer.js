import DarkModeButton from "@/components/DarkModeButton"
import { siteConfig } from "@/lib/config"

const Footer = () => {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="relative z-10 dark:bg-gray-800 flex-shrink-0 justify-center text-center m-auto w-full leading-6 text-sm p-6 bg-white dark:text-gray-400">
      <DarkModeButton /> © {currentYear}{" "}
      <a href={siteConfig("LINK")} className="font-semibold">
        {siteConfig("TITLE")}
        <span className="text-[#4285f4] dark:text-[#8ab4f8]">.</span>
      </a>
    </footer>
  )
}
export default Footer
