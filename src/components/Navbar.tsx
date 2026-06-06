import { useState, useEffect } from "react";
import { Instagram } from "lucide-react";

interface NavbarProps {
  onBookClick: () => void;
  activeSection: string;
}

export default function Navbar({ onBookClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync mobile menu open with body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle window resizing to close mobile menu
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.35, rootMargin: "-72px 0px 0px 0px" }
    );

    const sectionIds = [
      "services",
      "style-finder",
      "gallery",
      "faq",
      "policy",
      "why-asl",
      "before-after",
      "how-it-works",
      "booking"
    ];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = id === "booking" ? 110 : 72; // matching navbar height and padding
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const onItemClick = (id: string) => {
    if (id === "booking") {
      onBookClick();
    } else {
      scrollToSection(id);
    }
  };

  const navItems = [
    { title: "Services", id: "services" },
    { title: "Style Finder", id: "style-finder" },
    { title: "Gallery", id: "gallery" },
    { title: "FAQ", id: "faq" },
    { title: "Policy", id: "policy" },
    { title: "Book Now", id: "booking" }
  ];

  const mobileItems = [
    { title: "Services", id: "services" },
    { title: "Style Finder", id: "style-finder" },
    { title: "Before & After", id: "before-after" },
    { title: "FAQ", id: "faq" },
    { title: "Policy", id: "policy" }
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] border-b border-[#EDE8E3] h-[72px] max-md:h-[64px] flex items-center justify-between transition-all duration-300 md:px-[60px] px-6 ${
          isScrolled
            ? "bg-[#FDFAF7]/98 backdrop-blur-[14px] shadow-[0_4px_24px_rgba(0,0,0,0.07)]"
            : "bg-[#FDFAF7]/92 backdrop-blur-[14px]"
        }`}
      >
        {/* Left: Branding Wrapper */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            setActiveId("hero");
          }}
          className="flex items-center gap-2.5 no-underline shrink-0 nav-logo"
          aria-label="Nailed by ASL — Home"
        >
          <img
            src="/images/logo.jpg"
            alt="Nailed by ASL logo"
            className="w-[42px] h-[42px] rounded-[10px] object-cover border-[1.5px] border-[#EDE8E3] shrink-0 max-sm:w-[36px] max-sm:h-[36px] max-sm:rounded-[8px] nav-logo-img"
            width="42"
            height="42"
          />
          <div className="flex flex-col leading-[1.1] nav-logo-text-wrap">
            <span className="font-cormorant italic text-[19px] sm:text-[20px] font-semibold text-[#1A1A1A] whitespace-nowrap nav-logo-name max-[400px]:text-[16px]">
              Nailed my <span className="text-[#E8196A] not-italic">ASL</span>
            </span>
          </div>
        </a>

        {/* Centre: Nav links */}
        <div className="hidden md:flex items-center gap-[36px] nav-links nav-links-desktop">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onItemClick(item.id);
              }}
              className={`font-dmsans text-[13px] font-medium tracking-[0.08em] uppercase no-underline relative pb-[3px] transition-colors duration-200 ${
                activeId === item.id || (item.id === "booking" && activeId === "booking")
                  ? "text-[#E8196A]"
                  : "text-[#4A4A4A] hover:text-[#E8196A]"
              }`}
            >
              {item.title}
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] bg-[#E8196A] transition-all duration-300 ${
                  activeId === item.id || (item.id === "booking" && activeId === "booking")
                    ? "w-full"
                    : "w-0 hover:w-full"
                }`}
              />
            </a>
          ))}
        </div>

        {/* Right side Actions (Instagram and Book Now) */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.instagram.com/nailedbyasl_"
            target="_blank"
            rel="noopener noreferrer"
            title="Follow @nailedbyasl_ on Instagram"
            className="p-2 text-[#4A4A4A] hover:text-[#E8196A] transition-colors duration-200 nav-instagram-desktop max-md:hidden"
          >
            <Instagram size={20} />
          </a>

          <button
            onClick={onBookClick}
            className="font-dmsans text-[12px] font-semibold tracking-[0.12em] uppercase text-white bg-[#E8196A] px-6 py-[11px] border-none rounded-none cursor-crosshair hover:bg-[#C0144F] transition-colors duration-200 whitespace-nowrap nav-book-btn nav-book-btn-desktop max-md:hidden"
          >
            Book Now →
          </button>

          {/* Hamburger toggle for mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`hamburger md:hidden flex flex-col gap-[5px] cursor-pointer p-2 bg-none border-none outline-none focus:outline-none z-[1001] ${
              isOpen ? "open" : ""
            }`}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-[1.5px] bg-[#1A1A1A] transition-all duration-300 origin-center ${
                isOpen ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block w-6 h-[1.5px] bg-[#1A1A1A] transition-all duration-300 origin-center ${
                isOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-[1.5px] bg-[#1A1A1A] transition-all duration-300 origin-center ${
                isOpen ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu full overlay */}
      <div
        className={`mobile-menu fixed top-[64px] left-0 right-0 bottom-0 bg-[#FDFAF7] z-[999] flex flex-col items-center justify-center transition-all duration-350 ease-in-out md:hidden ${
          isOpen ? "open opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-3 pointer-events-none"
        }`}
      >
        <div className="flex flex-col w-full items-center justify-center max-h-[60vh] overflow-y-auto mb-16">
          {mobileItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onItemClick(item.id);
                setIsOpen(false);
              }}
              className="font-cormorant text-[42px] italic font-semibold text-[#1A1A1A] py-3 w-full text-center border-b border-[#EDE8E3] last-of-type:border-b-0 hover:text-[#E8196A] active:text-[#E8196A] transition-colors duration-200"
            >
              {item.title}
            </a>
          ))}
        </div>

        <div className="mobile-menu-footer absolute bottom-10 flex flex-col items-center gap-4 w-full px-6">
          <button
            onClick={() => {
              onItemClick("booking");
              setIsOpen(false);
            }}
            className="mobile-book-btn font-dmsans text-[13px] font-semibold tracking-[0.12em] uppercase text-white bg-[#E8196A] py-[14px] w-full text-center rounded-none border-none hover:bg-[#C0144F] transition-colors pointer-events-auto"
          >
            BOOK NOW →
          </button>
          <a
            href="https://www.instagram.com/nailedbyasl_"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-instagram font-dmsans text-[13px] text-[#9A9A9A] hover:text-[#E8196A] no-underline tracking-[0.05em] transition-colors"
          >
            @nailedbyasl_ Instagram
          </a>
        </div>
      </div>
    </>
  );
}
