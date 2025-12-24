"use client";
import React, { useState } from "react";
import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  value: string | number;
  label: string;
  icon: LucideIcon;
}

interface ActionButtonProps {
  icon: LucideIcon;
  label: string;
  isButton?: boolean;
  danger?: boolean;
}


import {
  Brain,
  UserCircle,
  ChevronDown,
  LogOut,
  Settings,
  Bookmark,
  Activity,
  Target,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

function NavBar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownItems = [
    { label: "Study Materials", path: "/studymaterials" },
    { label: "Exam Schedules", path: "/examschedules" },
    { label: "Previous Cutoffs", path: "/cutoffs" },
    { label: "Interview", path: "/interview" },
    { label: "Test Series", path: "/testseries" },
  ];

  return (
    <div className="w-full bg-black/80 backdrop-blur-lg text-white border-b border-gray-900 shadow-md sticky top-0 z-50">
      <div className="flex items-center justify-between py-4 px-6 max-w-7xl mx-auto">
        {/* LEFT SIDE */}
        <div className="flex items-center gap-10">
          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center gap-3 cursor-pointer group"
          >
            <Brain className="w-7 h-7 text-white group-hover:scale-110 transition-transform drop-shadow-[0_0_5px_rgba(255,255,255,0.4)]" />
            <span className="text-xl font-bold tracking-wide text-white">
              AceNset
            </span>
          </Link>

          {/* NAVIGATION */}
          <nav className="hidden md:flex items-center gap-8 text-gray-400 text-sm font-medium">
            <Link
              href="/"
              className="hover:text-white transition-colors tracking-wide"
            >
              Home
            </Link>

            {/* DROPDOWN */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-1 hover:text-white transition-colors tracking-wide"
              >
                Resources
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <div
                  className="absolute left-0 mt-3 w-52 bg-black/90 backdrop-blur-md
                             rounded-xl shadow-2xl border border-gray-800 
                             overflow-hidden animate-dropdown"
                >
                  {dropdownItems.map((item, i) => (
                    <Link
                      key={item.label}
                      href={item.path}
                      className={`block px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 transition-colors ${
                        i > 0 ? "border-t border-gray-900" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-5">
          {/* SIGN IN BUTTON */}
          <Link href="/login">
            <button
              className="px-5 py-2 bg-white text-black rounded-lg 
                         text-sm font-semibold shadow-md 
                         transition-opacity duration-200 hover:opacity-85"
            >
              Sign In
            </button>
          </Link>

          {/* PROFILE SHEET */}
          <Sheet>
            <SheetTrigger>
              <UserCircle className="w-9 h-9 text-gray-400 hover:text-white transition-colors cursor-pointer" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="bg-black/95 border-l border-gray-900 text-white backdrop-blur-xl 
                         shadow-[0_0_50px_rgba(0,0,0,0.8)] p-0 flex flex-col w-full sm:max-w-md"
            >
              {/* FIXED HEADER */}
              <div className="p-6 border-b border-gray-800 sticky top-0 bg-black/90 backdrop-blur-xl z-10">
                <SheetHeader>
                  <SheetTitle className="text-white font-extrabold text-2xl tracking-wider">
                    My Account
                  </SheetTitle>
                </SheetHeader>
              </div>

              {/* SCROLLABLE CONTENT */}
              <div className="overflow-y-auto p-6 space-y-8 h-full">
                {/* PROFILE */}
                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <UserCircle className="w-14 h-14 text-gray-300" />
                    <div>
                      <h2 className="text-xl font-bold text-white">Pranay</h2>
                      <p className="text-sm text-gray-400">
                        Scaler NSET Aspirant
                      </p>
                    </div>
                  </div>
                </div>

                {/* STATS GRID */}
                <div className="grid grid-cols-2 gap-3">
                  <StatCard
                    value="47"
                    label="Questions Solved"
                    icon={Bookmark}
                  />
                  <StatCard value="6" label="Tests Taken" icon={Settings} />
                  <StatCard value="82%" label="Accuracy" icon={Target} />
                  <StatCard value="#1241" label="Rank" icon={Activity} />
                </div>

                {/* STREAK */}
                <div className="p-5 bg-gray-900 border border-gray-800 rounded-xl flex justify-between items-center">
                  <p className="text-sm text-gray-300">Study Streak</p>
                  <h3 className="text-2xl font-extrabold text-white">
                    13 Days
                  </h3>
                </div>

                {/* ACTION ITEMS */}
                <div className="space-y-2 text-gray-300 pt-4 border-t border-gray-800">
                  <ActionButton icon={Settings} label="Settings" />
                  <ActionButton icon={Bookmark} label="Saved Items" />
                  <ActionButton icon={LogOut} label="Logout" isButton danger />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* DROPDOWN ANIMATION */}
      <style>{`
        @keyframes dropdown {
          0% { opacity: 0; transform: translateY(-6px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-dropdown { animation: dropdown 0.18s ease-out; }
      `}</style>
    </div>
  );
}

/* ---------------------------------------------------
   STAT CARD COMPONENT
--------------------------------------------------- */
const StatCard: React.FC<StatCardProps> = ({ value, label, icon: Icon }) => (
  <div
    className="p-4 bg-gray-900 border border-gray-800 rounded-xl 
      flex flex-col items-center justify-center space-y-2 
      hover:bg-gray-800 transition-colors cursor-pointer"
  >
    <Icon className="w-5 h-5 text-gray-300" />
    <h3 className="text-xl font-extrabold text-white">{value}</h3>
    <p className="text-xs text-gray-400 uppercase tracking-wider">{label}</p>
  </div>
);


/* ---------------------------------------------------
   ACTION BUTTON COMPONENT
--------------------------------------------------- */
const ActionButton: React.FC<ActionButtonProps> = ({
  icon: Icon,
  label,
  isButton = false,
  danger = false,
}) => {
  const baseColor = danger
    ? "text-red-400 hover:text-red-500"
    : "text-gray-300";

  const classes = `
    flex items-center gap-4 px-4 py-3 rounded-xl
    ${baseColor}
    hover:bg-gray-900 transition-all font-medium text-base
  `;

  if (isButton) {
    return (
      <button className={`${classes} w-full text-left`}>
        <Icon className="w-5 h-5" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <Link href="#" className={classes}>
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </Link>
  );
};
export default NavBar;
