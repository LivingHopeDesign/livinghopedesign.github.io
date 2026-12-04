import Image from "next/image";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { byPrefixAndName } from '@awesome.me/kit-e521f58c37/icons';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
        <a href="/">
          <Image
            className="dark:hidden h-35"
            src="/text_logo.svg"
            alt="Living Hope Design logo"
            width={250}
            height={20}
          />
          <Image
            className="hidden dark:block h-35"
            src="/text_logo_dark.svg"
            alt="Living Hope Design logo"
            width={250}
            height={20}
          />
        </a>
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Living Hope Design
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            COMING SOON
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-40.5"
            href="mailto:contact@livinghopedesign.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={byPrefixAndName.far['arrow-right']} />
            Get in Touch
          </a>
        </div>
      </main>
    </div>
  );
}
