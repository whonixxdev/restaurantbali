"use client";

import { useCallback, useState } from "react";
import { useLenis } from "lenis/react";
import {
  CalendarDays,
  Compass,
  Home,
  Info,
  Mail,
  MapPin,
} from "lucide-react";
import type { NotchItemData } from "../../animations/Animations";
import { NotchNav } from "../../animations/Animations";

const NAV_ITEMS: NotchItemData[] = [
  { id: "HOME", label: "HOME", icon: Home },
  { id: "EXPLORE", label: "EXPLORE", icon: Compass },
  { id: "REGIONS", label: "REGIONS", icon: MapPin },
  { id: "ABOUT", label: "ABOUT", icon: Info },
  { id: "CONTACT", label: "CONTACT", icon: Mail },
  { id: "RESERVATIONS", label: "RESERVATIONS", icon: CalendarDays, badge: "BOOK" },
];

export default function Navbars() {
  const lenis = useLenis();
  const [activeId, setActiveId] = useState<string>("HOME");

  const handleActiveChange = useCallback(
    (id: string) => {
      setActiveId(id);

      const target = document.getElementById(id.toLowerCase());

      if (!target) {
        return;
      }

      if (lenis) {
        lenis.scrollTo(target, { duration: 1.4 });
        return;
      }

      target.scrollIntoView({ behavior: "smooth" });
    },
    [lenis]
  );

  return (
    <NotchNav
      items={NAV_ITEMS}
      activeId={activeId}
      position="top"
      showLogo={false}
      showRightContent={false}
      onActiveChange={handleActiveChange}
    />
  );
}