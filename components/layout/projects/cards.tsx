import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Nepro from "@/public/images/projects/jejo/nepro.png";
import SplenDoor from "@/public/images/projects/jejo/splendor.png";
import GWallet from "@/public/images/projects/jejo/g-wallet.png";
import RushWallet from "@/public/images/projects/jejo/rushwallet.webp";
import VicSports from "@/public/images/projects/jejo/vicsports.png";
import Minigame from "@/public/images/projects/jejo/minigame.png";

import Inventory from "@/public/images/projects/julius/invertoy-api.png";
import LiveStreaming from "@/public/images/projects/julius/livestream-comment.png";
import SportsBetting from "@/public/images/projects/julius/sportsbetting.png";
import Baccarat from "@/public/images/projects/julius/baccarat.png";

import Silver from "@/public/images/projects/ivan/silver.png";
import SunTanning from "@/public/images/projects/ivan/suntanning.png";
import Zealestate from "@/public/images/projects/ivan/zealestate.png";
import Univonna from "@/public/images/projects/ivan/univonna.png";
import Million from "@/public/images/projects/ivan/million.png";

import HiltonCasino from "@/public/images/projects/william/hilton-casino.png";
import Nrg from "@/public/images/projects/william/nrg-casino.png";
import Lawsys from "@/public/images/projects/william/lawsys.png";
import Omg from "@/public/images/projects/william/omg-landing.png";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface Props {
  category: string;
}

export default function Cards({ category }: Props) {
  const [visibleCount, setVisibleCount] = useState(8);

  const projects = [
    {
      title: "SplenDoor Care",
      desc: "Experience compassionate care tailored to your loved one’s needs. Welcome to SplenDoor In Home Care, LLC, where dignity and comfort meet.",
      link: "https://www.splendoorcare.com/",
      image: SplenDoor,
      author: "Jejo Baldoza",
      category: "development",
      type: "iOS/Android, Web",
    },
    {
      title: "Nipro Philippines",
      desc: "A Japanese multinational delivering innovative, high-quality healthcare and welfare solutions",
      link: "https://nipro.com.ph/",
      image: Nepro,
      author: "Jejo Baldoza",
      category: "development",
      type: "Web",
    },    
    {
      title: "Rush Wallet",
      desc: "Cryptocurrency Wallet Website (South Korea) for Dragon Fly Chain",
      link: "https://www.behance.net/gallery/105151315/UIUX-Design",
      image: RushWallet,
      author: "Jejo Baldoza",
      category: "Design",
      type: "iOS/Android, Web",
    },
    {
      title: "G-Wallet",
      desc: "Cryptocurrency Wallet Website (South Korea) Maimai Intech, Inc.",
      link: "https://www.behance.net/gallery/105151315/UIUX-Design/modules/691469201",
      image: GWallet,
      author: "Jejo Baldoza",
      category: "Design",
      type: "Web",
    },
    {
      title: "VicSports",
      desc: "Sports Betting Website (South Korea) Maimai Intech, Inc.",
      link: "https://www.behance.net/gallery/105151315/UIUX-Design/modules/708606535",
      image: VicSports,
      author: "Jejo Baldoza",
      category: "Design",
      type: "Web",
    },
    {
      title: "Minigame",
      desc: "Minigame website featuring animations and real-time gameplay.",
      link: "https://www.behance.net/gallery/105151315/UIUX-Design",
      image: Minigame,
      author: "Jejo Baldoza",
      category: "Design",
      type: "Web",
    },
    {
      title: "Inventory Management API",
      desc: "API that manages stocks, items, and sales with automatic stock deduction and history tracking.",
      link: null,
      image: Inventory,
      author: "Julius Ablis",
      category: "Development",
      type: "Web",
    },
    {
      title: "Live Stream Comment System",
      desc: "A comment feature that supports replies, likes/dislikes, and nested threads for live sports streams.",
      link: null,
      image: LiveStreaming,
      author: "Julius Ablis",
      category: "Development",
      type: "Web",
    },
    {
      title: "Sports Betting API Aggregator",
      desc: "Service that aggregates sports events, odds, and markets into one unified API.",
      link: null,
      image: SportsBetting,
      author: "Julius Ablis",
      category: "Development",
      type: "Web",
    },
    {
      title: "Realtime Baccarat Game Engine",
      desc: "Backend engine that manages baccarat rounds, timers, dealer actions, and realtime updates via Socket.IO.",
      link: null,
      image: Baccarat,
      author: "Julius Ablis",
      category: "Development",
      type: "Web",
    },
    {
      title: "Realtime Baccarat Game Engine",
      desc: "Backend engine that manages baccarat rounds, timers, dealer actions, and realtime updates via Socket.IO.",
      link: null,
      image: Baccarat,
      author: "Julius Ablis",
      category: "Development",
      type: "Web",
    },
    {
      title: "Silicon Verified",
      desc: "Silicon Verified (SilVer) is a privately-owned IC design solutions house based in Alabang, Muntinlupa City, Philippines.",
      link: "https://www.siliconverified.com/",
      image: Silver,
      author: "Ivan Hendrick Navarro",
      category: "Development",
      type: "Web",
    },
    {
      title: "Suntanning",
      desc: "Singapore’s first indoor tanning studio with modern booths and exclusive California Tan products.",
      link: "https://suntanningstudio.com.sg/",
      image: SunTanning,
      author: "Ivan Hendrick Navarro",
      category: "Development",
      type: "Web",
    },
    {
      title: "Zealestate",
      desc: "E-Commerce Website for Real Estate Property",
      link: "https://suntanningstudio.com.sg/",
      image: Zealestate,
      author: "Ivan Hendrick Navarro",
      category: "Development",
      type: "Web",
    },
    {
      title: "Univonna",
      desc: "E-Commerce Website with Customize WooCommerce",
      link: "https://univonna.com/",
      image: Univonna,
      author: "Ivan Hendrick Navarro",
      category: "Development",
      type: "Web",
    },
    {
      title: "Million",
      desc: "Provider of part-marking, traceability, and plastic fabrication solutions, focused on quality and efficiency",
      link: "https://univonna.com/",
      image: Million,
      author: "Ivan Hendrick Navarro",
      category: "Development",
      type: "Web",
    },
    {
      title: "Hilton Casino",
      desc: "Online baccarat game and betting platform designed for smooth gameplay, real-time results, and engaging user experience.",
      link: null,
      image: HiltonCasino,
      author: "Willam Elcano II",
      category: "Development",
      type: "Web",
    },
    {
      title: "NRG Casino",
      desc: "A modern online casino betting platform delivering seamless gameplay, instant results, and an immersive user experience.",
      link: null,
      image: Nrg,
      author: "Willam Elcano II",
      category: "Development",
      type: "Web",
    },
    {
      title: "LawSys",
      desc: "A streamlined office management system built for organizing cases, clients, and tasks within a law firm.",
      link: null,
      image: Lawsys,
      author: "Willam Elcano II",
      category: "Development",
      type: "Web",
    },
    {
      title: "OMG Landing Page",
      desc: "A sleek landing page built for an online minigame betting site, focused on user engagement and smooth visual flow.",
      link: null,
      image: Omg,
      author: "Willam Elcano II",
      category: "Development",
      type: "Web",
    },
  ];

  const loadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  const openLink = (link: string) => {
    window.open(link, "_blank");
  };

  const filteredProjects = projects.filter(
    (item) =>
      category === "all" ||
      item.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-4 gap-5">
        {filteredProjects.slice(0, visibleCount).map((item, idx) => (
          <Card
            key={idx}
            className="dark:bg-neutral-900/50 backdrop-blur-md group cursor-pointer justify-between p-3 gap-4 border-1px border-white/0 hover:border-white/10 transition-all duration-500"
            onClick={() => item.link && openLink(item.link)}
          >
            <CardContent className="px-0">
              <Image
                src={item.image}
                alt={item.title}
                className="rounded-md h-48 object-cover"
                loading="lazy"
              />
            </CardContent>

            <CardHeader className="px-0">
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.desc}</CardDescription>

              {item.link && (
                <CardAction>
                  <ExternalLink className="text-neutral-900/30 group-hover:text-neutral-900 dark:text-white/20 dark:group-hover:text-white w-5 transition-all duration-300" />
                </CardAction>
              )}
            </CardHeader>

            <CardFooter className="text-white/30 text-xs px-0">
              <div className="flex items-center gap-2">
                <span className="text-white capitalize">{item.category}</span>
                <span className="text-muted">|</span>
                <span>{item.type}</span>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      {visibleCount < filteredProjects.length && (
        <Button
          onClick={loadMore}
          className="w-fit mx-auto dark:bg-neutral-950/75 dark:hover:bg-neutral-900/50 border text-white"
        >
          Load More
        </Button>
      )}
    </div>
  );
}
