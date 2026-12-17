// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { useEffect, useState, useSyncExternalStore } from "react";

// import {
//   Home,
//   FolderTree,
//   Video,
//   Headphones,
//   Image as ImageIcon,
//   FileText,
//   Users,
//   LogOut,
//   Menu,
//   X,
//   Moon,
//   Sun,
//   Search,
//   PanelRightClose,
//   PanelRightOpen,
//   ChevronDown,
//   ArrowUp,
//   Settings,
//   Eye,
//   MessageSquareQuote,
// } from "lucide-react";

// import type { LucideIcon } from "lucide-react";
// import { useAuth } from "@/app/context/AuthContext";
// import { useGetCenterVisionQuery } from "@/app/services/centerVision-api";


// // ======================================================
// // THEME
// // ======================================================

// export function useSavedTheme() {
//   return useSyncExternalStore(
//     (callback) => {
//       window.addEventListener("storage", callback);
//       window.addEventListener("shamssElber-theme-change", callback);

//       return () => {
//         window.removeEventListener("storage", callback);
//         window.removeEventListener("shamssElber-theme-change", callback);
//       };
//     },
//     () => {
//       try {
//         return window.localStorage.getItem("shamssElber-theme") === "dark";
//       } catch {
//         return false;
//       }
//     },
//     () => false
//   );
// }

// // ======================================================
// // NAVIGATION TYPES
// // ======================================================

// type NavigationItem = {
//   href: string;
//   label: string;
//   englishLabel?: string;
//   icon: LucideIcon;
//   active?: boolean;
//   children?: NavigationItem[];
// };

// // ======================================================
// // NAVBAR
// // ======================================================

// export default function Navbar() {
//   const auth = useAuth();

//   const { data: centerVisionResponse } = useGetCenterVisionQuery();
//   const archiveDescription = centerVisionResponse?.data?.Vision ?? "";

//   // console.log(centerVisionResponse)

//   const pathname = usePathname();
//   const router = useRouter();

//   const darkMode = useSavedTheme();

//   // ====================================================
//   // SYNC THEME
//   // ====================================================

//   useEffect(() => {
//     document.documentElement.classList.toggle("dark", darkMode);
//   }, [darkMode]);

//   const [collapsed, setCollapsed] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [expandedItems, setExpandedItems] = useState<string[]>([]);

//   // ====================================================
//   // SIDEBAR WIDTH
//   // ====================================================

//   useEffect(() => {
//     document.documentElement.style.setProperty(
//       "--archive-sidebar-width",
//       collapsed ? "76px" : "260px"
//     );
//   }, [collapsed]);

//   // ====================================================
//   // MOBILE DRAWER
//   // ====================================================

//   useEffect(() => {
//     if (!mobileMenuOpen) return;

//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "Escape") {
//         setMobileMenuOpen(false);
//       }
//     };

//     document.addEventListener("keydown", handleKeyDown);
//     document.body.style.overflow = "hidden";

//     return () => {
//       document.removeEventListener("keydown", handleKeyDown);
//       document.body.style.overflow = "";
//     };
//   }, [mobileMenuOpen]);

//   // ====================================================
//   // NAVIGATION HELPERS
//   // ====================================================

//   const toggleExpanded = (href: string) => {
//     setExpandedItems((current) =>
//       current.includes(href)
//         ? current.filter((item) => item !== href)
//         : [...current, href]
//     );
//   };

//   const isPathActive = (href: string) =>
//     href === "/"
//       ? pathname === "/"
//       : pathname === href || pathname.startsWith(`${href}/`);

//   const getActiveChildHref = (children: NavigationItem[] = []) =>
//     children
//       .filter((child) => isPathActive(child.href))
//       .sort((a, b) => b.href.length - a.href.length)[0]?.href;

//   const user = auth.user;
//   const isAdminUser = user?.isAdmin === true;


//   const [showScrollTop, setShowScrollTop] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setShowScrollTop(window.scrollY > 100);
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });

//     handleScroll();

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   // ====================================================
//   // NAVIGATION
//   // ====================================================

//   const navigation: NavigationItem[] = isAdminUser
//     ? [
//         {
//           href: "/",
//           label: "الرئيسية", englishLabel: "Home",
//           icon: Home,
//           active: pathname === "/",
//         },
//         {
//           href: "/videos",
//           label: "أرشيف الفيديو", englishLabel: "Video Archive",
//           icon: Video,
//           active: isPathActive("/videos"),
//           children: [
//             { href: "/videos", label: "الانتاج النهائى", englishLabel: "Final Production", icon: Video },
//             // { href: "/videos/add", label: "إضافة فيديو", englishLabel: "Add Video", icon: Video },
//             { href: "/videos/raw-camera", label: "مقاطع خام من الكاميرا", englishLabel: "Raw Footage", icon: Video, },
//             { href: "/videos/making-bts", label: "كواليس التصوير", englishLabel: "Making of BTS", icon: Video, },
//             { href: "/videos/library", label: "مكتبة الفيديوهات", englishLabel: "Video Library", icon: Video, },
//           ],
//         },
//         {
//           href: "/audioss",
//           label: "أرشيف الصوت", englishLabel: "Audio Archive ",
//           icon: Headphones,
//           active: isPathActive("/audios"),
//           children: [
//             { href: "/audios", label: "الانتاج النهائى", englishLabel: "Final Production", icon: Headphones },
//             { href: "/audios/library", label: "مكتبة الأوديو", englishLabel: "Audio Library", icon: Headphones, },
//           ],
//         },
//         {
//           href: "/imagess",
//           label: "أرشيف الصور", englishLabel: "Photo Archive",
//           icon: ImageIcon,
//           active: isPathActive("/images"),
//           children: [
//             { href: "/images", label: "صور", englishLabel: "Photos", icon: ImageIcon },
//             { href: "/images/project-files", label: "ملفات برامج التصميم", englishLabel: "Project Files", icon: ImageIcon },
//             { href: "/images/library", label: "مكتبة الصور", englishLabel: "Image Library", icon: ImageIcon, },
//           ],
//         },
//         {
//           href: "/filess",
//           label: "أرشيف الملفات", englishLabel: "File Archive ",
//           icon: FileText,
//           active: isPathActive("/files"),
//         },
//         {
//           href: "/deaconss",
//           label: "أرشيف ُمكرسي شمس البر", englishLabel: "Shams Elber Consecrated Archive",
//           icon: Users,
//           active: isPathActive("/deacons"),
//         },
//         {
//           href: "/categoriess",
//           label: "القوائم", englishLabel: "Categories",
//           icon: FolderTree,
//           active:
//             isPathActive("/categories") ||
//             isPathActive("/admin/dropdowns"),
//           children: [
//             {
//               href: "/categoriess",
//               label: "كل القوائم", englishLabel: "All Categories",
//               icon: FolderTree,
//             },
//             {
//               href: "/admin/dropdowns",
//               label: "القوائم المنسدلة", englishLabel: "Dropdown Lists",
//               icon: FolderTree,
//             },
//           ],
//         },
//         {
//           href: "/settings",
//           label: "الإعدادات",
//           englishLabel: "Settings",
//           icon: Settings,
//           active: pathname.startsWith("/settings"),
//           children: [
//             {
//               href: "/settings/account",
//               label: "الحساب",
//               englishLabel: "Account",
//               icon: Users,
//               active: pathname === "/settings/account",
//             },
//             {
//               href: "/admin/center-vision",
//               label: "رؤية المركز",
//               englishLabel: "Center Vision",
//               icon: Eye,
//               active: pathname.startsWith("/admin/center-vision"),
//             },
//             {
//               href: "/admin/motivational-phrases",
//               label: "العبارات التحفيزية",
//               englishLabel: "Motivational Phrases",
//               icon: MessageSquareQuote,
//               active: pathname.startsWith("/admin/motivational-phrases"),
//             },
//           ],
//         },
//       ]
//     : [
//         {
//           href: "/",
//           label: "الرئيسية", englishLabel: "Home",
//           icon: Home,
//           active: pathname === "/",
//         },
//         {
//           href: "/videos",
//           label: "أرشيف الفيديو", englishLabel: "Video Archive",
//           icon: Video,
//           active: isPathActive("/videos"),
//           children: [
//             { href: "/videos", label: "الانتاج النهائى", englishLabel: "Final Production", icon: Video },
//             // { href: "/videos/add", label: "إضافة فيديو", englishLabel: "Add Video", icon: Video },
//             { href: "/videos/raw-camera", label: "مقاطع خام من الكاميرا", englishLabel: "Raw Footage", icon: Video, },
//             { href: "/videos/making-bts", label: "كواليس التصوير", englishLabel: "Making of BTS", icon: Video, },
//             { href: "/videos/library", label: "مكتبة الفيديوهات", englishLabel: "Video Library", icon: Video, },
//           ],
//         },
//         {
//           href: "/audioss",
//           label: "أرشيف الصوت", englishLabel: "Audio Archive ",
//           icon: Headphones,
//           active: isPathActive("/audios"),
//           children: [
//             { href: "/audios", label: "الانتاج النهائى", englishLabel: "Final Production", icon: Headphones },
//             { href: "/audios/library", label: "مكتبة الأوديو", englishLabel: "Audio Library", icon: Headphones, },
//           ],
//         },
//         {
//           href: "/imagess",
//           label: "أرشيف الصور", englishLabel: "Photo Archive",
//           icon: ImageIcon,
//           active: isPathActive("/images"),
//           children: [
//             { href: "/imagess", label: "صور", englishLabel: "Photos", icon: ImageIcon },
//             { href: "/images/project-files", label: "ملفات برامج التصميم", englishLabel: "Project Files", icon: ImageIcon },
//             { href: "/images/library", label: "مكتبة الصور", englishLabel: "Image Library", icon: ImageIcon, },
//           ],
//         },
//         { href: "/filess", label: "أرشيف الملفات", englishLabel: "File Archive ", icon: FileText, active: isPathActive("/files"), },
//         { href: "/deaconss", label: "أرشيف ُمكرسي شمس البر", englishLabel: "Shams Elber Consecrated Archive", icon: Users, active: isPathActive("/deacons"), },
//         { href: "/account", label: "إعدادات الحساب", englishLabel: "Account Settings", icon: Settings },
//       ];

//   // ====================================================
//   // SEARCH
//   // ====================================================

//   const normalizedSearch = searchQuery.trim().toLocaleLowerCase();

//   const filteredNavigation = navigation
//     .map((item) => {
//       if (!normalizedSearch) return item;

//       const parentMatches =
//         item.label.toLocaleLowerCase().includes(normalizedSearch) ||
//         item.englishLabel?.toLocaleLowerCase().includes(normalizedSearch);

//       const matchingChildren = item.children?.filter(
//         (child) =>
//           child.label.toLocaleLowerCase().includes(normalizedSearch) ||
//           child.englishLabel?.toLocaleLowerCase().includes(normalizedSearch)
//       );

//       if (parentMatches) return item;

//       if (matchingChildren?.length) {
//         return { ...item, children: matchingChildren };
//       }

//       return null;
//     })
//     .filter((item): item is NavigationItem => item !== null);

//   // ====================================================
//   // ACTIONS
//   // ====================================================

//   const toggleTheme = () => {
//     const nextTheme = darkMode ? "light" : "dark";

//     try {
//       window.localStorage.setItem("shamssElber-theme", nextTheme);
//     } catch {
//       // Theme still works for the current session.
//     }

//     document.documentElement.classList.toggle(
//       "dark",
//       nextTheme === "dark"
//     );

//     window.dispatchEvent(new Event("shamssElber-theme-change"));
//   };

//   const handleLogout = async () => {
//     try {
//       setMobileMenuOpen(false);
//       await auth.logout();
//       router.replace("/sign-in");
//     } catch (error) {
//       console.error("Logout error:", error);
//     }
//   };

//   const closeMobileMenu = () => {
//     setMobileMenuOpen(false);
//   };

//   // ====================================================
//   // THEME CLASSES
//   // ====================================================

//   const sidebarTheme = darkMode
//     ? "bg-[#26231F] border-[#4A443B] text-[#E6E0D3]"
//     : "bg-white border-[#E6DCC6] text-[#4A4A4A]";

//   const headerTheme = darkMode
//     ? "bg-[#26231F]/95 border-[#4A443B]"
//     : "bg-white/95 border-[#E6DCC6]";

//   const searchTheme = darkMode
//     ? "bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] border-[#4A443B]"
//     : "bg-white text-[#4A4A4A] placeholder:text-[#766F63] border-[#E6DCC6]";

//   const focusClasses = darkMode
//     ? "focus:border-[#F7D75A] focus:ring-2 focus:ring-[#F7D75A]/20"
//     : "focus:border-[#B86E00] focus:ring-2 focus:ring-[#B86E00]/15";

//   // ====================================================
//   // NAVIGATION ITEM
//   // ====================================================

//   const renderNavItem = (
//     item: NavigationItem,
//     mobile = false
//   ) => {
//     const Icon = item.icon;

//     const hasChildren = Boolean(item.children?.length);

//     const activeChildHref = getActiveChildHref(item.children);

//     const childIsActive = Boolean(activeChildHref);

//     const isActive = Boolean(
//       item.active || isPathActive(item.href) || childIsActive
//     );

//     const isExpanded =
//       expandedItems.includes(item.href) ||
//       childIsActive ||
//       (Boolean(normalizedSearch) && hasChildren);

//     return (
//       <div key={item.href} className="w-full">
//         <div className="flex items-center gap-1">
//           <Link
//             href={item.href}
//             onClick={mobile ? closeMobileMenu : undefined}
//             title={!mobile && collapsed ? item.label : undefined}
//             aria-current={isActive && !hasChildren ? "page" : undefined}
//             className={`
//               group relative flex min-h-12 min-w-0 flex-1
//               items-center gap-3 rounded-xl px-3
//               text-sm font-semibold no-underline
//               transition-all duration-200

//               ${
//                 isActive
//                   ? darkMode
//                     ? "bg-[#3D3320] text-[#F7D75A]"
//                     : "bg-[#FFF0C7] text-[#9A5B00]"
//                   : darkMode
//                     ? "text-[#B8B0A0] hover:bg-[#38332D] hover:text-[#FAF6EC]"
//                     : "text-[#5E5A52] hover:bg-[#FFF6E0] hover:text-[#9A5B00]"
//               }

//               ${collapsed && !mobile ? "lg:justify-center lg:px-0" : ""}

//               focus-visible:outline-none
//               focus-visible:ring-[3px]
//               ${darkMode ? "focus-visible:ring-[#F7D75A]" : "focus-visible:ring-[#B86E00]"}
//               focus-visible:ring-offset-2
//               ${darkMode ? "focus-visible:ring-offset-[#26231F]" : "focus-visible:ring-offset-white"}
//             `}
//           >
//             <Icon
//               size={19}
//               strokeWidth={isActive ? 2.2 : 1.8}
//               className="shrink-0"
//             />

//             {(!collapsed || mobile) && (
//               <span className="flex min-w-0 flex-1 flex-col items-start justify-center leading-tight">
//                 {item.englishLabel && (
//                   <span className="truncate text-[12px] font-bold">
//                     {item.englishLabel}
//                   </span>
//                 )}
//                 <span className="truncate text-[11px] font-medium opacity-80">
//                   {item.label}
//                 </span>
//               </span>
//             )}

//             {isActive && (!collapsed || mobile) && (
//               <span
//                 className={`size-1.5 shrink-0 rounded-full ${
//                   darkMode ? "bg-[#F7B83E]" : "bg-[#E8890C]"
//                 }`}
//               />
//             )}
//           </Link>

//           {hasChildren && (!collapsed || mobile) && (
//             <button
//               type="button"
//               onClick={() => toggleExpanded(item.href)}
//               aria-label={
//                 isExpanded
//                   ? `إغلاق ${item.label}`
//                   : `فتح ${item.label}`
//               }
//               aria-expanded={isExpanded}
//               className={`
//                 grid size-9 shrink-0 place-items-center
//                 rounded-lg transition-colors

//                 ${
//                   darkMode
//                     ? "text-[#A39B8B] hover:bg-[#38332D] hover:text-[#FFC95C]"
//                     : "text-[#6B655A] hover:bg-[#FFF0C7] hover:text-[#6F4200]"
//                 }
//               `}
//             >
//               <ChevronDown
//                 size={16}
//                 className={`transition-transform duration-200 ${
//                   isExpanded ? "rotate-180" : ""
//                 }`}
//               />
//             </button>
//           )}
//         </div>

//         {/* Nested Navigation */}

//         {hasChildren && isExpanded && (!collapsed || mobile) && (
//           <div
//             className={`
//               mr-5 mt-1 flex flex-col gap-1
//               border-r pr-3
//               ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}
//             `}
//           >
//             {item.children!.map((child) => {
//               const ChildIcon = child.icon;

//               const childActive = activeChildHref === child.href;

//               return (
//                 <Link
//                   key={child.href}
//                   href={child.href}
//                   onClick={mobile ? closeMobileMenu : undefined}
//                   aria-current={childActive ? "page" : undefined}
//                   className={`
//                     flex min-h-11 items-center gap-2
//                     rounded-lg px-3 py-2
//                     text-xs font-semibold
//                     transition-colors

//                     ${
//                       childActive
//                         ? darkMode
//                           ? "bg-[#3D3320] text-[#F7D75A]"
//                           : "bg-[#FFF0C7] text-[#9A5B00]"
//                         : darkMode
//                           ? "text-[#B8B0A0] hover:bg-[#38332D] hover:text-[#FAF6EC]"
//                           : "text-[#5E5A52] hover:bg-[#FFF6E0] hover:text-[#9A5B00]"
//                     }
//                   `}
//                 >
//                   <ChildIcon size={15} className="shrink-0" />

//                   <span className="flex min-w-0 flex-1 flex-col items-start leading-tight">
//                     {child.englishLabel && (
//                       <span className="truncate text-[11px] font-bold">
//                         {child.englishLabel}
//                       </span>
//                     )}
//                     <span className="truncate text-[10px] font-medium opacity-80">
//                       {child.label}
//                     </span>
//                   </span>
//                 </Link>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     );
//   };

//   // ====================================================
//   // SEARCH INPUT
//   // ====================================================

//   const renderSearchInput = (mobile = false) => (
//     <div
//       className={`relative flex items-center ${
//         mobile ? "w-full" : "w-full max-w-md"
//       }`}
//     >
//       <Search
//         size={18}
//         className={`
//           pointer-events-none absolute right-3
//           ${darkMode ? "text-[#A39B8B]" : "text-[#6B655A]"}
//         `}
//       />

//       <input
//         type="search"
//         value={searchQuery}
//         onChange={(event) => setSearchQuery(event.target.value)}
//         placeholder="ابحث في القائمة..."
//         aria-label="البحث في القائمة"
//         className={`
//           h-10 w-full rounded-xl border
//           py-2 pr-10 pl-4
//           text-sm outline-none
//           transition-all duration-200

//           ${focusClasses}
//           ${searchTheme}
//         `}
//       />
//     </div>
//   );

//   // ====================================================
//   // LOGOUT BUTTON
//   // ====================================================

//   const logoutButton = (mobile = false) => (
//     <button
//       type="button"
//       onClick={handleLogout}
//       title="تسجيل الخروج"
//       className={`
//         flex h-11 w-full items-center gap-3
//         rounded-xl px-3 text-sm font-semibold
//         text-[#C62F2F] transition-colors

//         hover:bg-red-500/10

//         ${mobile ? "justify-center" : ""}
//         ${collapsed && !mobile ? "justify-center px-0" : ""}
//       `}
//     >
//       <LogOut size={19} className="shrink-0" />

//       {(mobile || !collapsed) && (
//         <span>تسجيل الخروج</span>
//       )}
//     </button>
//   );

//   // ====================================================
//   // THEME TOGGLE BUTTON
//   // ====================================================

//   const themeToggle = (mobile = false) => (
//     <button
//       type="button"
//       onClick={toggleTheme}
//       title={darkMode ? "الوضع الفاتح" : "الوضع الداكن"}
//       aria-label={darkMode ? "الوضع الفاتح" : "الوضع الداكن"}
//       className={`
//         grid size-10 shrink-0 place-items-center
//         rounded-xl transition-all duration-200

//         ${
//           mobile ? "" : "border"
//         }

//         ${
//           darkMode
//             ? "border-[#4A443B] text-[#F7D75A] hover:bg-[#38332D] hover:text-[#FFC95C]"
//             : "border-[#E6DCC6] text-[#9A5B00] hover:bg-[#FFF0C7] hover:text-[#6F4200]"
//         }
//       `}
//     >
//       {darkMode ? (
//         <Sun size={19} />
//       ) : (
//         <Moon size={19} />
//       )}
//     </button>
//   );

//   // ====================================================
//   // SIDEBAR
//   // ====================================================

//   return (
//     <>
//       {/* =================================================
//           DESKTOP SIDEBAR
//       ================================================= */}

//       <aside
//         className={`
//           fixed inset-y-0 right-0 z-40
//           hidden flex-col border-l
//           transition-[width] duration-200 ease-in-out
//           lg:flex

//           ${sidebarTheme}
//           ${collapsed ? "w-19" : "w-65"}
//         `}
//       >
//         {/* Logo Header */}

//         <div
//           className={`
//             flex h-25 shrink-0 items-center
//             border-b px-4

//             ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}
//             ${collapsed ? "justify-center" : "justify-between"}
//           `}
//         >
//           {!collapsed && (
//             <Link
//               href="/"
//               aria-label="OCR Archive Home"
//               className="relative h-40 w-40 shrink-0"
//             >
//               <Image
//                 src={
//                   darkMode
//                     ? "/white-text-logo.png"
//                     : "/black-text-logo.png"
//                 }
//                 alt="OCR Archive"
//                 fill
//                 priority
//                 sizes="150px"
//                 className="object-contain"
//               />
//             </Link>
//           )}

//           <button
//             type="button"
//             onClick={() => setCollapsed((prev) => !prev)}
//             title={collapsed ? "توسيع القائمة" : "تصغير القائمة"}
//             aria-label={collapsed ? "توسيع القائمة" : "تصغير القائمة"}
//             className={`
//               grid size-9 shrink-0 place-items-center
//               rounded-lg transition-all duration-200

//               ${
//                 darkMode
//                   ? "text-[#A39B8B] hover:bg-[#38332D] hover:text-[#FAF6EC]"
//                   : "text-[#6B655A] hover:bg-[#FFF6E0] hover:text-[#363636]"
//               }
//             `}
//           >
//             {collapsed ? (
//               <PanelRightOpen size={19} />
//             ) : (
//               <PanelRightClose size={19} />
//             )}
//           </button>
//         </div>

//         {/* Navigation */}

//         <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5">
//           {!collapsed && (
//             <p
//               className={`
//                 mb-3 px-2 text-[10px]
//                 font-bold tracking-wider
//                 ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}
//               `}
//             >
//               القائمة الرئيسية
//             </p>
//           )}

//           <nav
//             aria-label="القائمة الرئيسية"
//             className="flex flex-col gap-1.5"
//           >
//             {filteredNavigation.map((item) =>
//               renderNavItem(item)
//             )}

//             {filteredNavigation.length === 0 && !collapsed && (
//               <p
//                 className={`
//                   px-3 py-5 text-center text-xs
//                   ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}
//                 `}
//               >
//                 لا توجد نتائج
//               </p>
//             )}
//           </nav>
//         </div>

//         {/* Sidebar Footer */}

//         <div
//           className={`
//             shrink-0 border-t p-3
//             ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}
//           `}
//         >
//           {logoutButton()}
//         </div>
//       </aside>

//       {/* =================================================
//           DESKTOP TOP HEADER
//       ================================================= */}

//       <header
//         dir="rtl"
//         className={`
//           sticky top-0 z-9999 hidden
//           h-25 items-center justify-between gap-4
//           border-b px-5 backdrop-blur-xl
//           transition-[margin] duration-200
//           lg:mr-(--archive-sidebar-width,260px)
//           lg:flex

//           ${headerTheme}
//         `}
//       >
//         {/* Search + Archive Description */}

//         <div className="flex min-w-0 flex-1 items-center gap-5">
//           {renderSearchInput()}

//           <p
//             className={`
//               hidden shrink-0 text-lg font-bold xl:block
//               ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}
//             `}
//           >
//             {archiveDescription}
//           </p>
//         </div>

//         {/* Header Actions */}

//         <div className="flex shrink-0 items-center gap-2">
//           {themeToggle()}
//         </div>
//       </header>

//       {/* =================================================
//           MOBILE TOP HEADER
//       ================================================= */}

//       <header
//         dir="rtl"
//         className={`
//           sticky top-0 z-30
//           flex h-17 items-center justify-between gap-3
//           border-b px-4 backdrop-blur-xl
//           lg:hidden

//           ${headerTheme}
//         `}
//       >
//         {/* Menu Button */}

//         <button
//           type="button"
//           onClick={() => setMobileMenuOpen(true)}
//           aria-label="فتح القائمة"
//           aria-expanded={mobileMenuOpen}
//           aria-controls="mobile-navigation"
//           className={`
//             grid size-10 shrink-0 place-items-center
//             rounded-xl transition-colors

//             ${
//               darkMode
//                 ? "text-[#A39B8B] hover:bg-[#38332D]"
//                 : "text-[#6B655A] hover:bg-[#FFF6E0]"
//             }
//           `}
//         >
//           <Menu size={21} />
//         </button>

//         {/* Theme Toggle */}

//         {themeToggle(true)}
//       </header>

//       {/* =================================================
//           MOBILE ARCHIVE DESCRIPTION
//       ================================================= */}

//       <div
//         dir="rtl"
//         className={`
//           sticky top-17 z-20
//           border-b px-4 py-2
//           text-center text-xs font-medium
//           lg:hidden

//           ${
//             darkMode
//               ? "bg-[#26231F] text-[#B8B0A0] border-[#4A443B]"
//               : "bg-[#FFFDF8] text-[#5E5A52] border-[#E6DCC6]"
//           }
//         `}
//       >
//         {archiveDescription}
//       </div>

//       {/* =================================================
//           MOBILE BACKDROP
//       ================================================= */}

//       {mobileMenuOpen && (
//         <button
//           type="button"
//           aria-label="إغلاق القائمة"
//           onClick={closeMobileMenu}
//           className="
//             fixed inset-0 z-40
//             bg-black/50 backdrop-blur-[2px]
//             lg:hidden
//           "
//         />
//       )}

//       {/* =================================================
//           MOBILE SIDEBAR
//       ================================================= */}

//       <aside
//         id="mobile-navigation"
//         aria-label="القائمة الرئيسية"
//         aria-hidden={!mobileMenuOpen}
//         className={`
//           fixed inset-y-0 right-0 z-50
//           flex w-70 flex-col border-l
//           shadow-2xl transition-transform duration-200
//           lg:hidden

//           ${sidebarTheme}

//           ${
//             mobileMenuOpen
//               ? "translate-x-0"
//               : "translate-x-full"
//           }
//         `}
//       >
//         {/* Mobile Logo */}

//         <div
//           className={`
//             flex h-19 shrink-0 items-center
//             justify-between border-b px-4

//             ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}
//           `}
//         >
//           <Link
//             href="/"
//             className="relative h-12 w-38.75"
//             onClick={closeMobileMenu}
//           >
//             <Image
//               src={
//                 darkMode
//                   ? "/white-text-logo.png"
//                   : "/black-text-logo.png"
//               }
//               alt="OCR Archive"
//               fill
//               className="object-contain object-right"
//             />
//           </Link>

//           <button
//             type="button"
//             onClick={closeMobileMenu}
//             aria-label="إغلاق القائمة"
//             className={`
//               grid size-9 place-items-center
//               rounded-lg transition-colors

//               ${
//                 darkMode
//                   ? "text-[#A39B8B] hover:bg-[#38332D] hover:text-[#FAF6EC]"
//                   : "text-[#6B655A] hover:bg-[#FFF6E0] hover:text-[#363636]"
//               }
//             `}
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Mobile Search */}

//         <div className="shrink-0 px-3 py-4">
//           {renderSearchInput(true)}
//         </div>

//         {/* Mobile Links */}

//         <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-5">
//           <p
//             className={`
//               mb-3 px-2 text-[10px]
//               font-bold tracking-wider
//               ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}
//             `}
//           >
//             القائمة الرئيسية
//           </p>

//           <nav className="flex flex-col gap-1.5">
//             {filteredNavigation.map((item) =>
//               renderNavItem(item, true)
//             )}

//             {filteredNavigation.length === 0 && (
//               <p
//                 className={`
//                   px-3 py-5 text-center text-xs
//                   ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}
//                 `}
//               >
//                 لا توجد نتائج
//               </p>
//             )}
//           </nav>
//         </div>

//         {/* Mobile Footer */}

//         <div
//           className={`
//             shrink-0 border-t p-3
//             ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}
//           `}
//         >
//           {logoutButton(true)}
//         </div>
//       </aside>

//       {/* SCROLL TO TOP BUTTON */}
//       <button
//         type="button"
//         onClick={scrollToTop}
//         aria-label="العودة إلى أعلى الصفحة"
//         title="العودة إلى أعلى الصفحة"
//         className={`
//           fixed bottom-6 left-6 z-10000
//           grid size-12 place-items-center
//           rounded-full border shadow-lg
//           transition-all duration-300
//           hover:-translate-y-1 hover:shadow-xl
//           focus-visible:outline-none focus-visible:ring-2
//           ${
//             showScrollTop
//               ? "translate-y-0 scale-100 opacity-100"
//               : "pointer-events-none translate-y-5 scale-75 opacity-0"
//           }
//           ${
//             darkMode
//               ? "border-[#6A5730] bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#FFC95C] focus-visible:ring-[#F7D75A]"
//               : "border-[#E6DCC6] bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F] focus-visible:ring-[#B86E00]"
//           }
//         `}
//       >
//         <ArrowUp size={22} strokeWidth={2.5} />
//       </button>
//     </>
//   );
// }






"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

import {
  Home,
  FolderTree,
  Video,
  Headphones,
  Image as ImageIcon,
  FileText,
  Users,
  LogOut,
  Menu,
  X,
  Moon,
  Sun,
  Search,
  PanelRightClose,
  PanelRightOpen,
  ChevronDown,
  ArrowUp,
  Settings,
  Eye,
  MessageSquareQuote,
  // UserPlus,
  Users2Icon,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { useAuth } from "@/app/context/AuthContext";
import { useGetCenterVisionQuery } from "@/app/services/centerVision-api";


// ======================================================
// THEME
// ======================================================

export function useSavedTheme() {
  return useSyncExternalStore(
    (callback) => {
      window.addEventListener("storage", callback);
      window.addEventListener("shamssElber-theme-change", callback);

      return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener("shamssElber-theme-change", callback);
      };
    },
    () => {
      try {
        return window.localStorage.getItem("shamssElber-theme") === "dark";
      } catch {
        return false;
      }
    },
    () => false
  );
}

// ======================================================
// NAVIGATION TYPES
// ======================================================

type NavigationItem = {
  href: string;
  label: string;
  englishLabel?: string;
  icon: LucideIcon;
  active?: boolean;
  children?: NavigationItem[];
};

// ======================================================
// NAVBAR
// ======================================================

export default function Navbar() {
  const auth = useAuth();

  const { data: centerVisionResponse } = useGetCenterVisionQuery();
  const archiveDescription = centerVisionResponse?.data?.Vision ?? "";

  // console.log(centerVisionResponse)

  const pathname = usePathname();
  const router = useRouter();

  const darkMode = useSavedTheme();

  // ====================================================
  // SYNC THEME
  // ====================================================

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  // ====================================================
  // SIDEBAR WIDTH
  // ====================================================

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--archive-sidebar-width",
      collapsed ? "76px" : "260px"
    );
  }, [collapsed]);

  // ====================================================
  // MOBILE DRAWER
  // ====================================================

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // ====================================================
  // NAVIGATION HELPERS
  // ====================================================

  const toggleExpanded = (href: string) => {
    setExpandedItems((current) =>
      current.includes(href)
        ? current.filter((item) => item !== href)
        : [...current, href]
    );
  };

  const isPathActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const getActiveChildHref = (children: NavigationItem[] = []) =>
    children
      .filter((child) => isPathActive(child.href))
      .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  const user = auth.user;
  const isAdminUser = user?.isAdmin === true;


  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ====================================================
  // NAVIGATION
  // ====================================================

  const navigation: NavigationItem[] = isAdminUser
    ? [
        {
          href: "/",
          label: "الرئيسية", englishLabel: "Home",
          icon: Home,
          active: pathname === "/",
        },
        {
          href: "/videos",
          label: "أرشيف الفيديو", englishLabel: "Video Archive",
          icon: Video,
          active: isPathActive("/videos"),
          children: [
            { href: "/videos", label: "الانتاج النهائى", englishLabel: "Final Production", icon: Video },
            // { href: "/videos/add", label: "إضافة فيديو", englishLabel: "Add Video", icon: Video },
            { href: "/videos/raw-camera", label: "مقاطع خام من الكاميرا", englishLabel: "Raw Footage", icon: Video, },
            { href: "/videos/making-bts", label: "كواليس التصوير", englishLabel: "Making of BTS", icon: Video, },
            { href: "/videos/library", label: "مكتبة الفيديوهات", englishLabel: "Video Library", icon: Video, },
          ],
        },
        {
          href: "/audios",
          label: "أرشيف الصوت", englishLabel: "Audio Archive ",
          icon: Headphones,
          active: isPathActive("/audios"),
          children: [
            { href: "/audios", label: "الانتاج النهائى", englishLabel: "Final Production", icon: Headphones },
            { href: "/audios/library", label: "مكتبة الأوديو", englishLabel: "Audio Library", icon: Headphones, },
          ],
        },
        {
          href: "/images",
          label: "أرشيف الصور", englishLabel: "Photo Archive",
          icon: ImageIcon,
          active: isPathActive("/images"),
          children: [
            { href: "/images", label: "صور", englishLabel: "Photos", icon: ImageIcon },
            { href: "/images/project-files", label: "ملفات برامج التصميم", englishLabel: "Project Files", icon: ImageIcon },
            { href: "/images/library", label: "مكتبة الصور", englishLabel: "Image Library", icon: ImageIcon, },
          ],
        },
        {
          href: "/filess",
          label: "أرشيف الملفات", englishLabel: "File Archive ",
          icon: FileText,
          active: isPathActive("/files"),
        },
        {
          href: "/deaconss",
          label: "أرشيف ُمكرسي شمس البر", englishLabel: "Shams Elber Consecrated Archive",
          icon: Users,
          active: isPathActive("/deacons"),
        },
        {
          href: "/categories",
          label: "القوائم", englishLabel: "Categories",
          icon: FolderTree,
          active:
            isPathActive("/categories") ||
            isPathActive("/admin/dropdowns"),
          children: [
            {
              href: "/categories",
              label: "كل القوائم", englishLabel: "All Categories",
              icon: FolderTree,
            },
            {
              href: "/admin/dropdowns",
              label: "القوائم المنسدلة", englishLabel: "Dropdown Lists",
              icon: FolderTree,
            },
          ],
        },
        {
          href: "/settings",
          label: "الإعدادات",
          englishLabel: "Settings",
          icon: Settings,
          active: pathname.startsWith("/settings"),
          children: [
            {
              href: "/settings/account",
              label: "الحساب",
              englishLabel: "Account",
              icon: Users,
              active: pathname === "/settings/account",
            },
            {
              href: "/admin/storage",
              label: "الإعدادات",
              englishLabel: "Settings",
              icon: Settings,
            },
            {
              href: "/admin/center-vision",
              label: "رؤية المركز",
              englishLabel: "Center Vision",
              icon: Eye,
              active: pathname.startsWith("/admin/center-vision"),
            },
            {
              href: "/admin/motivational-phrases",
              label: "العبارات التحفيزية",
              englishLabel: "Motivational Phrases",
              icon: MessageSquareQuote,
              active: pathname.startsWith("/admin/motivational-phrases"),
            },
            // {
            //   href: "/admin/users/add",
            //   label: "إضافة مستخدم",
            //   englishLabel: "Add User",
            //   icon: UserPlus,
            //   active: pathname.startsWith("/admin/users/add"),
            // },
            {
              href: "/admin/users",
              label: "المستخدم",
              englishLabel: "Users",
              icon: Users2Icon,
              active: pathname.startsWith("/admin/users"),
            },
          ],
        },
      ]
    : [
        {
          href: "/",
          label: "الرئيسية", englishLabel: "Home",
          icon: Home,
          active: pathname === "/",
        },
        {
          href: "/videos",
          label: "أرشيف الفيديو", englishLabel: "Video Archive",
          icon: Video,
          active: isPathActive("/videos"),
          children: [
            { href: "/videos", label: "الانتاج النهائى", englishLabel: "Final Production", icon: Video },
            // { href: "/videos/add", label: "إضافة فيديو", englishLabel: "Add Video", icon: Video },
            { href: "/videos/raw-camera", label: "مقاطع خام من الكاميرا", englishLabel: "Raw Footage", icon: Video, },
            { href: "/videos/making-bts", label: "كواليس التصوير", englishLabel: "Making of BTS", icon: Video, },
            { href: "/videos/library", label: "مكتبة الفيديوهات", englishLabel: "Video Library", icon: Video, },
          ],
        },
        {
          href: "/audios",
          label: "أرشيف الصوت", englishLabel: "Audio Archive ",
          icon: Headphones,
          active: isPathActive("/audios"),
          children: [
            { href: "/audios", label: "الانتاج النهائى", englishLabel: "Final Production", icon: Headphones },
            { href: "/audios/library", label: "مكتبة الأوديو", englishLabel: "Audio Library", icon: Headphones, },
          ],
        },
        {
          href: "/images",
          label: "أرشيف الصور", englishLabel: "Photo Archive",
          icon: ImageIcon,
          active: isPathActive("/images"),
          children: [
            { href: "/images", label: "صور", englishLabel: "Photos", icon: ImageIcon },
            { href: "/images/project-files", label: "ملفات برامج التصميم", englishLabel: "Project Files", icon: ImageIcon },
            { href: "/images/library", label: "مكتبة الصور", englishLabel: "Image Library", icon: ImageIcon, },
          ],
        },
        { href: "/filess", label: "أرشيف الملفات", englishLabel: "File Archive ", icon: FileText, active: isPathActive("/files"), },
        { href: "/deaconss", label: "أرشيف ُمكرسي شمس البر", englishLabel: "Shams Elber Consecrated Archive", icon: Users, active: isPathActive("/deacons"), },
        { href: "/account", label: "إعدادات الحساب", englishLabel: "Account Settings", icon: Settings },
      ];

  // ====================================================
  // SEARCH
  // ====================================================

  const normalizedSearch = searchQuery.trim().toLocaleLowerCase();

  const filteredNavigation = navigation
    .map((item) => {
      if (!normalizedSearch) return item;

      const parentMatches =
        item.label.toLocaleLowerCase().includes(normalizedSearch) ||
        item.englishLabel?.toLocaleLowerCase().includes(normalizedSearch);

      const matchingChildren = item.children?.filter(
        (child) =>
          child.label.toLocaleLowerCase().includes(normalizedSearch) ||
          child.englishLabel?.toLocaleLowerCase().includes(normalizedSearch)
      );

      if (parentMatches) return item;

      if (matchingChildren?.length) {
        return { ...item, children: matchingChildren };
      }

      return null;
    })
    .filter((item): item is NavigationItem => item !== null);

  // ====================================================
  // ACTIONS
  // ====================================================

  const toggleTheme = () => {
    const nextTheme = darkMode ? "light" : "dark";

    try {
      window.localStorage.setItem("shamssElber-theme", nextTheme);
    } catch {
      // Theme still works for the current session.
    }

    document.documentElement.classList.toggle(
      "dark",
      nextTheme === "dark"
    );

    window.dispatchEvent(new Event("shamssElber-theme-change"));
  };

  const handleLogout = async () => {
    try {
      setMobileMenuOpen(false);
      await auth.logout();
      router.replace("/sign-in");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // ====================================================
  // THEME CLASSES
  // ====================================================

  const sidebarTheme = darkMode
    ? "bg-[#26231F] border-[#4A443B] text-[#E6E0D3]"
    : "bg-white border-[#E6DCC6] text-[#4A4A4A]";

  const headerTheme = darkMode
    ? "bg-[#26231F]/95 border-[#4A443B]"
    : "bg-white/95 border-[#E6DCC6]";

  const searchTheme = darkMode
    ? "bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] border-[#4A443B]"
    : "bg-white text-[#4A4A4A] placeholder:text-[#766F63] border-[#E6DCC6]";

  const focusClasses = darkMode
    ? "focus:border-[#F7D75A] focus:ring-2 focus:ring-[#F7D75A]/20"
    : "focus:border-[#B86E00] focus:ring-2 focus:ring-[#B86E00]/15";

  // ====================================================
  // NAVIGATION ITEM
  // ====================================================

  const renderNavItem = (
    item: NavigationItem,
    mobile = false
  ) => {
    const Icon = item.icon;

    const hasChildren = Boolean(item.children?.length);

    const activeChildHref = getActiveChildHref(item.children);

    const childIsActive = Boolean(activeChildHref);

    const isActive = Boolean(
      item.active || isPathActive(item.href) || childIsActive
    );

    const isExpanded =
      expandedItems.includes(item.href) ||
      childIsActive ||
      (Boolean(normalizedSearch) && hasChildren);

    return (
      <div key={item.href} className="w-full">
        <div className="flex items-center gap-1">
          <Link
            href={item.href}
            onClick={mobile ? closeMobileMenu : undefined}
            title={!mobile && collapsed ? item.label : undefined}
            aria-current={isActive && !hasChildren ? "page" : undefined}
            className={`
              group relative flex min-h-12 min-w-0 flex-1
              items-center gap-3 rounded-xl px-3
              text-sm font-semibold no-underline
              transition-all duration-200

              ${
                isActive
                  ? darkMode
                    ? "bg-[#3D3320] text-[#F7D75A]"
                    : "bg-[#FFF0C7] text-[#9A5B00]"
                  : darkMode
                    ? "text-[#B8B0A0] hover:bg-[#38332D] hover:text-[#FAF6EC]"
                    : "text-[#5E5A52] hover:bg-[#FFF6E0] hover:text-[#9A5B00]"
              }

              ${collapsed && !mobile ? "lg:justify-center lg:px-0" : ""}

              focus-visible:outline-none
              focus-visible:ring-[3px]
              ${darkMode ? "focus-visible:ring-[#F7D75A]" : "focus-visible:ring-[#B86E00]"}
              focus-visible:ring-offset-2
              ${darkMode ? "focus-visible:ring-offset-[#26231F]" : "focus-visible:ring-offset-white"}
            `}
          >
            <Icon
              size={19}
              strokeWidth={isActive ? 2.2 : 1.8}
              className="shrink-0"
            />

            {(!collapsed || mobile) && (
              <span className="flex min-w-0 flex-1 flex-col items-start justify-center leading-tight">
                {item.englishLabel && (
                  <span className="truncate text-[12px] font-bold">
                    {item.englishLabel}
                  </span>
                )}
                <span className="truncate text-[11px] font-medium opacity-80">
                  {item.label}
                </span>
              </span>
            )}

            {isActive && (!collapsed || mobile) && (
              <span
                className={`size-1.5 shrink-0 rounded-full ${
                  darkMode ? "bg-[#F7B83E]" : "bg-[#E8890C]"
                }`}
              />
            )}
          </Link>

          {hasChildren && (!collapsed || mobile) && (
            <button
              type="button"
              onClick={() => toggleExpanded(item.href)}
              aria-label={
                isExpanded
                  ? `إغلاق ${item.label}`
                  : `فتح ${item.label}`
              }
              aria-expanded={isExpanded}
              className={`
                grid size-9 shrink-0 place-items-center
                rounded-lg transition-colors

                ${
                  darkMode
                    ? "text-[#A39B8B] hover:bg-[#38332D] hover:text-[#FFC95C]"
                    : "text-[#6B655A] hover:bg-[#FFF0C7] hover:text-[#6F4200]"
                }
              `}
            >
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  isExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
          )}
        </div>

        {/* Nested Navigation */}

        {hasChildren && isExpanded && (!collapsed || mobile) && (
          <div
            className={`
              mr-5 mt-1 flex flex-col gap-1
              border-r pr-3
              ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}
            `}
          >
            {item.children!.map((child) => {
              const ChildIcon = child.icon;

              const childActive = activeChildHref === child.href;

              return (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={mobile ? closeMobileMenu : undefined}
                  aria-current={childActive ? "page" : undefined}
                  className={`
                    flex min-h-11 items-center gap-2
                    rounded-lg px-3 py-2
                    text-xs font-semibold
                    transition-colors

                    ${
                      childActive
                        ? darkMode
                          ? "bg-[#3D3320] text-[#F7D75A]"
                          : "bg-[#FFF0C7] text-[#9A5B00]"
                        : darkMode
                          ? "text-[#B8B0A0] hover:bg-[#38332D] hover:text-[#FAF6EC]"
                          : "text-[#5E5A52] hover:bg-[#FFF6E0] hover:text-[#9A5B00]"
                    }
                  `}
                >
                  <ChildIcon size={15} className="shrink-0" />

                  <span className="flex min-w-0 flex-1 flex-col items-start leading-tight">
                    {child.englishLabel && (
                      <span className="truncate text-[11px] font-bold">
                        {child.englishLabel}
                      </span>
                    )}
                    <span className="truncate text-[10px] font-medium opacity-80">
                      {child.label}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // ====================================================
  // SEARCH INPUT
  // ====================================================

  const renderSearchInput = (mobile = false) => (
    <div
      className={`relative flex items-center ${
        mobile ? "w-full" : "w-full max-w-md"
      }`}
    >
      <Search
        size={18}
        className={`
          pointer-events-none absolute right-3
          ${darkMode ? "text-[#A39B8B]" : "text-[#6B655A]"}
        `}
      />

      <input
        type="search"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder="ابحث في القائمة..."
        aria-label="البحث في القائمة"
        className={`
          h-10 w-full rounded-xl border
          py-2 pr-10 pl-4
          text-sm outline-none
          transition-all duration-200

          ${focusClasses}
          ${searchTheme}
        `}
      />
    </div>
  );

  // ====================================================
  // LOGOUT BUTTON
  // ====================================================

  const logoutButton = (mobile = false) => (
    <button
      type="button"
      onClick={handleLogout}
      title="تسجيل الخروج"
      className={`
        flex h-11 w-full items-center gap-3
        rounded-xl px-3 text-sm font-semibold
        text-[#C62F2F] transition-colors

        hover:bg-red-500/10

        ${mobile ? "justify-center" : ""}
        ${collapsed && !mobile ? "justify-center px-0" : ""}
      `}
    >
      <LogOut size={19} className="shrink-0" />

      {(mobile || !collapsed) && (
        <span>تسجيل الخروج</span>
      )}
    </button>
  );

  // ====================================================
  // THEME TOGGLE BUTTON
  // ====================================================

  const themeToggle = (mobile = false) => (
    <button
      type="button"
      onClick={toggleTheme}
      title={darkMode ? "الوضع الفاتح" : "الوضع الداكن"}
      aria-label={darkMode ? "الوضع الفاتح" : "الوضع الداكن"}
      className={`
        grid size-10 shrink-0 place-items-center
        rounded-xl transition-all duration-200

        ${
          mobile ? "" : "border"
        }

        ${
          darkMode
            ? "border-[#4A443B] text-[#F7D75A] hover:bg-[#38332D] hover:text-[#FFC95C]"
            : "border-[#E6DCC6] text-[#9A5B00] hover:bg-[#FFF0C7] hover:text-[#6F4200]"
        }
      `}
    >
      {darkMode ? (
        <Sun size={19} />
      ) : (
        <Moon size={19} />
      )}
    </button>
  );

  // ====================================================
  // SIDEBAR
  // ====================================================

  return (
    <>
      {/* =================================================
          DESKTOP SIDEBAR
      ================================================= */}

      <aside
        className={`
          fixed inset-y-0 right-0 z-40
          hidden flex-col border-l
          transition-[width] duration-200 ease-in-out
          lg:flex

          ${sidebarTheme}
          ${collapsed ? "w-19" : "w-65"}
        `}
      >
        {/* Sidebar Logo / Collapse Header */}

        <div
          className={`
            flex shrink-0 items-center border-b px-3
            transition-all duration-200
            ${collapsed ? "h-25 justify-center" : "h-25 justify-between"}
            ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}
          `}
        >
          {!collapsed && (
            <Link
              href="/"
              aria-label="OCR Archive Home"
              className="relative h-40 w-40 shrink-0"
            >
              <Image
                src={
                  darkMode
                    ? "/white-text-logo.png"
                    : "/black-text-logo.png"
                }
                alt="OCR Archive"
                fill
                priority
                sizes="160px"
                className="object-contain"
              />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            title={collapsed ? "توسيع القائمة" : "تصغير القائمة"}
            aria-label={collapsed ? "توسيع القائمة" : "تصغير القائمة"}
            aria-expanded={!collapsed}
            className={`
              grid shrink-0 place-items-center
              rounded-lg transition-all duration-200
              ${collapsed ? "size-11" : "size-9"}
              ${
                darkMode
                  ? "text-[#A39B8B] hover:bg-[#38332D] hover:text-[#FAF6EC]"
                  : "text-[#6B655A] hover:bg-[#FFF6E0] hover:text-[#363636]"
              }
            `}
          >
            {collapsed ? (
              <PanelRightOpen size={22} />
            ) : (
              <PanelRightClose size={19} />
            )}
          </button>
        </div>

        {/* Navigation */}

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5">
          {!collapsed && (
            <p
              className={`
                mb-3 px-2 text-[10px]
                font-bold tracking-wider
                ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}
              `}
            >
              القائمة الرئيسية
            </p>
          )}

          <nav
            aria-label="القائمة الرئيسية"
            className="flex flex-col gap-1.5"
          >
            {filteredNavigation.map((item) =>
              renderNavItem(item)
            )}

            {filteredNavigation.length === 0 && !collapsed && (
              <p
                className={`
                  px-3 py-5 text-center text-xs
                  ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}
                `}
              >
                لا توجد نتائج
              </p>
            )}
          </nav>
        </div>

        {/* Sidebar Footer */}

        <div
          className={`
            shrink-0 border-t p-3
            ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}
          `}
        >
          {logoutButton()}
        </div>
      </aside>

      {/* =================================================
          DESKTOP TOP HEADER
      ================================================= */}

      <header
        dir="rtl"
        className={`
          sticky top-0 z-9999 hidden
          h-25 items-center justify-between gap-4
          border-b px-5 backdrop-blur-xl
          transition-[margin] duration-200
          lg:mr-(--archive-sidebar-width,260px)
          lg:flex

          ${headerTheme}
        `}
      >
        {/* Search + Archive Description */}

        <div className="flex min-w-0 flex-1 items-center gap-5">
          {collapsed && (
            <Link
              href="/"
              aria-label="OCR Archive Home"
              className="relative h-40 w-40 shrink-0"
            >
              <Image
                src={
                  darkMode
                    ? "/white-text-logo.png"
                    : "/black-text-logo.png"
                }
                alt="OCR Archive"
                fill
                priority
                sizes="160px"
                className="object-contain"
              />
            </Link>
          )}

          {renderSearchInput()}

          <p
            className={`
              hidden shrink-0 text-lg font-bold xl:block
              ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}
            `}
          >
            {archiveDescription}
          </p>
        </div>

        {/* Header Actions */}

        <div className="flex shrink-0 items-center gap-2">
          {themeToggle()}
        </div>
      </header>

      {/* =================================================
          MOBILE TOP HEADER
      ================================================= */}

      <header
        dir="rtl"
        className={`
          sticky top-0 z-30
          flex h-17 items-center justify-between gap-3
          border-b px-4 backdrop-blur-xl
          lg:hidden

          ${headerTheme}
        `}
      >
        {/* Menu Button */}

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="فتح القائمة"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          className={`
            grid size-10 shrink-0 place-items-center
            rounded-xl transition-colors

            ${
              darkMode
                ? "text-[#A39B8B] hover:bg-[#38332D]"
                : "text-[#6B655A] hover:bg-[#FFF6E0]"
            }
          `}
        >
          <Menu size={21} />
        </button>

        {/* Theme Toggle */}

        {themeToggle(true)}
      </header>

      {/* =================================================
          MOBILE ARCHIVE DESCRIPTION
      ================================================= */}

      <div
        dir="rtl"
        className={`
          sticky top-17 z-20
          border-b px-4 py-2
          text-center text-xs font-medium
          lg:hidden

          ${
            darkMode
              ? "bg-[#26231F] text-[#B8B0A0] border-[#4A443B]"
              : "bg-[#FFFDF8] text-[#5E5A52] border-[#E6DCC6]"
          }
        `}
      >
        {archiveDescription}
      </div>

      {/* =================================================
          MOBILE BACKDROP
      ================================================= */}

      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="إغلاق القائمة"
          onClick={closeMobileMenu}
          className="
            fixed inset-0 z-40
            bg-black/50 backdrop-blur-[2px]
            lg:hidden
          "
        />
      )}

      {/* =================================================
          MOBILE SIDEBAR
      ================================================= */}

      <aside
        id="mobile-navigation"
        aria-label="القائمة الرئيسية"
        aria-hidden={!mobileMenuOpen}
        className={`
          fixed inset-y-0 right-0 z-50
          flex w-70 flex-col border-l
          shadow-2xl transition-transform duration-200
          lg:hidden

          ${sidebarTheme}

          ${
            mobileMenuOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >
        {/* Mobile Logo */}

        <div
          className={`
            flex h-19 shrink-0 items-center
            justify-between border-b px-4

            ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}
          `}
        >
          <Link
            href="/"
            className="relative h-12 w-38.75"
            onClick={closeMobileMenu}
          >
            <Image
              src={
                darkMode
                  ? "/white-text-logo.png"
                  : "/black-text-logo.png"
              }
              alt="OCR Archive"
              fill
              className="object-contain object-right"
            />
          </Link>

          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="إغلاق القائمة"
            className={`
              grid size-9 place-items-center
              rounded-lg transition-colors

              ${
                darkMode
                  ? "text-[#A39B8B] hover:bg-[#38332D] hover:text-[#FAF6EC]"
                  : "text-[#6B655A] hover:bg-[#FFF6E0] hover:text-[#363636]"
              }
            `}
          >
            <X size={20} />
          </button>
        </div>

        {/* Mobile Search */}

        <div className="shrink-0 px-3 py-4">
          {renderSearchInput(true)}
        </div>

        {/* Mobile Links */}

        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-5">
          <p
            className={`
              mb-3 px-2 text-[10px]
              font-bold tracking-wider
              ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}
            `}
          >
            القائمة الرئيسية
          </p>

          <nav className="flex flex-col gap-1.5">
            {filteredNavigation.map((item) =>
              renderNavItem(item, true)
            )}

            {filteredNavigation.length === 0 && (
              <p
                className={`
                  px-3 py-5 text-center text-xs
                  ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}
                `}
              >
                لا توجد نتائج
              </p>
            )}
          </nav>
        </div>

        {/* Mobile Footer */}

        <div
          className={`
            shrink-0 border-t p-3
            ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}
          `}
        >
          {logoutButton(true)}
        </div>
      </aside>

      {/* SCROLL TO TOP BUTTON */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="العودة إلى أعلى الصفحة"
        title="العودة إلى أعلى الصفحة"
        className={`
          fixed bottom-6 left-6 z-10000
          grid size-12 place-items-center
          rounded-full border shadow-lg
          transition-all duration-300
          hover:-translate-y-1 hover:shadow-xl
          focus-visible:outline-none focus-visible:ring-2
          ${
            showScrollTop
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-5 scale-75 opacity-0"
          }
          ${
            darkMode
              ? "border-[#6A5730] bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#FFC95C] focus-visible:ring-[#F7D75A]"
              : "border-[#E6DCC6] bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F] focus-visible:ring-[#B86E00]"
          }
        `}
      >
        <ArrowUp size={22} strokeWidth={2.5} />
      </button>
    </>
  );
}


