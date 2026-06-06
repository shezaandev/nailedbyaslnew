import { useState, useEffect } from "react";
import { SERVICES_DATA, TIME_SLOTS, POLICIES_DATA } from "../data";
import { ServiceCategory, SubService } from "../types";
import { Check, Calendar, Clock, Sparkles, User, Phone, Mail, AlertTriangle, X, ArrowLeft, ArrowRight, CornerDownRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BookingFormProps {
  preselectedCategoryId: string;
  onResetPreselected: () => void;
  preselectedServiceName?: string;
  onResetPreselectedService?: () => void;
}

export default function BookingForm({ 
  preselectedCategoryId, 
  onResetPreselected,
  preselectedServiceName = "",
  onResetPreselectedService
}: BookingFormProps) {
  // Current step state (1 to 5)
  const [step, setStep] = useState(1);

  // Selector choices
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [selectedSubService, setSelectedSubService] = useState<SubService | null>(null);
  
  // Date & Time selection
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");

  // Contact info
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  // Errors state
  const [errors, setErrors] = useState({
    fullName: "",
    phone: "",
    email: ""
  });

  // Policy checkbox & modal open action
  const [policyAccepted, setPolicyAccepted] = useState(false);
  const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);

  // Handler for preselected category from the service slider
  useEffect(() => {
    if (preselectedCategoryId) {
      const cat = SERVICES_DATA.find(c => c.id === preselectedCategoryId);
      if (cat) {
        setSelectedCategory(cat);
        setSelectedSubService(null); // Reset subservice to force fresh select
        setStep(1); // Force return to Step 1
        
        // Scroll to container
        const el = document.getElementById("booking-container");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  }, [preselectedCategoryId]);

  // Handler for preselected service from the Style Finder Quiz or other sources
  useEffect(() => {
    if (preselectedServiceName) {
      let foundCategory: ServiceCategory | null = null;
      let foundSub: SubService | null = null;
      
      for (const cat of SERVICES_DATA) {
        const sub = cat.subServices.find(
          s => s.name.toLowerCase() === preselectedServiceName.toLowerCase() || 
               s.id.toLowerCase() === preselectedServiceName.toLowerCase()
        );
        if (sub) {
          foundCategory = cat;
          foundSub = sub;
          break;
        }
      }
      
      if (foundCategory && foundSub) {
        setSelectedCategory(foundCategory);
        setSelectedSubService(foundSub);
        setStep(1); // Keep on Step 1 so they can see chosen service, or let they press next
        
        // Scroll to container
        const el = document.getElementById("booking-container");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "end" });
        }
        
        if (onResetPreselectedService) {
          onResetPreselectedService();
        }
      }
    }
  }, [preselectedServiceName, onResetPreselectedService]);

  // Calendar State
  const [currentMonth, setCurrentMonth] = useState<Date>(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const handlePrevMonth = () => {
    const today = new Date();
    const prevMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    // Don't navigate to months prior to current real-time month
    if (prevMonth.getFullYear() > today.getFullYear() || 
       (prevMonth.getFullYear() === today.getFullYear() && prevMonth.getMonth() >= today.getMonth())) {
      setCurrentMonth(prevMonth);
    }
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  // Generate calendar days
  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay(); // index 0-6
    const totalDays = new Date(year, month + 1, 0).getDate(); // 28-31

    const days = [];
    
    // Fill empty padding days representing previous month's cells
    for (let i = 0; i < firstDayIndex; i++) {
      days.push(null);
    }

    const todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0);

    for (let d = 1; d <= totalDays; d++) {
      const dateOption = new Date(year, month, d);
      const dayOfWeek = dateOption.getDay();
      
      const isPast = dateOption.getTime() < todayDate.getTime();
      const isClosed = dayOfWeek === 0 || dayOfWeek === 1; // Sun/Mon closed
      
      days.push({
        dayNumber: d,
        date: dateOption,
        clickAllowed: !isPast && !isClosed,
        isClosedText: isClosed,
        isPastText: isPast
      });
    }

    return days;
  };

  const daysGrid = getDaysInMonth();
  const weekLabels = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  // Calendar month rendering text
  const monthNames = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
  ];

  // Validation rules
  const validateStep3 = () => {
    let isValid = true;
    const newErrors = { fullName: "", phone: "", email: "" };

    if (!fullName || fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name (minimum 2 characters).";
      isValid = false;
    }

    const cleanPhone = phone.replace(/\D/g, "");
    if (!phone || cleanPhone.length < 10) {
      newErrors.phone = "Requires a valid phone number (minimum 10 numeric digits).";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      newErrors.email = "Please supply a valid email address.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleNextStep3 = () => {
    if (validateStep3()) {
      setStep(4);
    }
  };

  // Fully Reset State to go back home
  const resetAll = () => {
    setStep(1);
    setSelectedCategory(null);
    setSelectedSubService(null);
    setSelectedDate(null);
    setSelectedTimeSlot("");
    setFullName("");
    setPhone("");
    setEmail("");
    setNotes("");
    setPolicyAccepted(false);
    onResetPreselected();
  };

  return (
    <section id="booking" className="relative py-24 bg-bg-primary grain-overlay text-left">
      <div id="booking-container" className="max-w-[1200px] mx-auto px-6 md:px-12 w-full">
        
        {/* Header Block */}
        <div className="text-center md:text-left mb-12">
          <span className="font-dmsans text-[11px] font-bold tracking-[0.2em] text-accent-pink uppercase block mb-3">
            05 / BOOK YOUR SLOT
          </span>
          <h2 className="font-cormorant italic text-accent-dark tracking-tight font-medium" style={{ fontSize: "clamp(36px, 5vw, 64px)" }}>
            Ready to get nailed?
          </h2>
          <p className="font-dmsans text-text-body text-base mt-2 max-w-xl leading-relaxed">
            Choose your signature set and book a slot. ASL will review your options and shoot a confirmation text with deposit credentials shortly.
          </p>
        </div>

        {/* Progress Tracker Bar */}
        <div className="max-w-4xl mx-auto mb-14 px-4">
          <div className="relative flex justify-between items-center w-full">
            
            {/* Background connecting tube */}
            <div className="absolute left-0 right-0 h-[2px] bg-border-warm -z-10" />
            <div 
              className="absolute left-0 h-[2px] bg-accent-pink -z-10 transition-all duration-500" 
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            />

            {[
              { num: 1, label: "SERVICE" },
              { num: 2, label: "DATE & TIME" },
              { num: 3, label: "DETAILS" },
              { num: 4, label: "CONFIRM" }
            ].map((node) => {
              const isActive = step === node.num;
              const isCompleted = step > node.num;
              return (
                <div key={node.num} className="flex flex-col items-center gap-2 bg-bg-primary px-3">
                  <div
                    className={`w-7 h-7 rounded-none flex items-center justify-center font-bebas text-sm transition-all duration-300 ${
                      isCompleted 
                        ? "bg-accent-pink text-white" 
                        : isActive 
                        ? "bg-accent-pink text-white scale-110 shadow-[0_4px_10px_rgba(232,25,106,0.2)]" 
                        : "bg-white border border-border-warm text-text-muted"
                    }`}
                  >
                    {isCompleted ? <Check size={14} className="stroke-[3]" /> : node.num}
                  </div>
                  <span
                    className={`font-dmsans text-[10px] tracking-widest font-bold hidden sm:inline-block ${
                      isActive || isCompleted ? "text-accent-pink animate-pulse" : "text-text-muted"
                    }`}
                  >
                    {node.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Wizard Panel Container */}
        <div className="max-w-4xl mx-auto bg-white border border-border-warm shadow-[0_8px_40px_rgba(0,0,0,0.04)] overflow-hidden">
          
          <AnimatePresence mode="wait">
            
            {/* STEP 1: CHOOSE A SERVICE/CATEGORY */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="p-8 md:p-12 text-left"
              >
                <div className="mb-6 flex flex-wrap gap-2 items-center justify-between">
                  <h3 className="font-playfair text-2xl font-bold text-accent-dark">
                    What are you coming in for?
                  </h3>
                  <span className="font-dmsans text-[10px] bg-accent-pink-soft px-3 py-1 font-bold text-accent-pink uppercase tracking-widest">
                    STEP 1 of 4
                  </span>
                </div>

                {/* Categories Responsive Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {SERVICES_DATA.map((cat) => {
                    const isSelected = selectedCategory?.id === cat.id;
                    return (
                      <div
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setSelectedSubService(null); // Reset subservice selection
                        }}
                        className={`p-6 border transition-all duration-300 relative group cursor-crosshair text-left ${
                          isSelected
                            ? "bg-[#FFF5F8] border-accent-pink shadow-[0_8px_20px_rgba(232,25,106,0.05)]"
                            : "bg-white border-border-warm hover:border-accent-pink/40 hover:-translate-y-1 hover:shadow-md"
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute top-4 right-4 text-accent-pink bg-accent-pink-soft p-1 rounded-full">
                            <Check size={12} className="stroke-[3]" />
                          </div>
                        )}
                        <span className="font-dmsans text-[9px] font-bold text-accent-pink tracking-widest block mb-2">
                          {cat.tag}
                        </span>
                        <h4 className="font-playfair text-lg font-bold text-accent-dark mb-1">
                          {cat.name}
                        </h4>
                        <div className="flex items-baseline gap-1 mb-2">
                          <span className="font-dmsans text-[9px] text-text-muted uppercase tracking-wider">Starts From</span>
                          <span className="font-bebas text-2xl text-accent-pink">£{cat.startingPrice}</span>
                        </div>
                        <p className="font-dmsans text-xs text-text-body line-clamp-2 leading-relaxed">
                          Precision {cat.name.toLowerCase()} design sessions with extensive detail work.
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Dynamic Sub-Service Grid - Appears once a category is selected */}
                {selectedCategory && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-t border-border-warm/60 pt-8"
                  >
                    <div className="flex items-center gap-2 mb-4 text-accent-pink font-dmsans text-xs uppercase font-bold tracking-wider">
                      <CornerDownRight size={14} className="stroke-[3.5]" />
                      <span>Select precise service option:</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {selectedCategory.subServices.map((sub) => {
                        const isSubSelected = selectedSubService?.id === sub.id;
                        return (
                          <div
                            key={sub.id}
                            onClick={() => setSelectedSubService(sub)}
                            className={`p-4 border transition-all duration-200 text-left relative flex gap-3 cursor-crosshair ${
                              isSubSelected
                                ? "bg-[#FFF5F8] border-accent-pink shadow-sm"
                                : "bg-white border-border-warm/80 hover:border-accent-pink/30 hover:bg-bg-primary/30"
                            }`}
                          >
                            <div className="flex-shrink-0 mt-1">
                              <div className={`w-4.5 h-4.5 rounded-none border flex items-center justify-center ${
                                isSubSelected ? "border-accent-pink text-accent-pink bg-accent-pink-soft" : "border-text-muted"
                              }`}>
                                {isSubSelected && <Check size={10} className="stroke-[3.5]" />}
                              </div>
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-baseline mb-1">
                                <h5 className="font-playfair text-sm font-bold text-accent-dark truncate mr-2">
                                  {sub.name}
                                </h5>
                                <span className="font-bebas text-lg text-accent-pink">£{sub.price}</span>
                              </div>
                              <p className="font-dmsans text-xs text-text-body leading-relaxed mb-1.5 opacity-90">
                                {sub.description}
                              </p>
                              <span className="font-dmsans text-[10px] text-text-muted">
                                ⏱ Duration: {sub.duration}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Next CTA */}
                <div className="flex justify-end border-t border-border-warm/50 pt-6">
                  <button
                    disabled={!selectedSubService}
                    onClick={() => setStep(2)}
                    className={`font-dmsans text-[11px] font-bold tracking-widest uppercase px-10 py-4 cursor-crosshair ${
                      selectedSubService
                        ? "bg-accent-pink text-white hover:bg-opacity-90 shadow-md"
                        : "bg-border-warm text-text-muted cursor-not-allowed"
                    }`}
                  >
                    Next Step: Choose Date ➔
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: CHOOSE DATE & TIME */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="p-8 md:p-12 text-left"
              >
                <div className="mb-6 flex flex-wrap gap-2 items-center justify-between">
                  <h3 className="font-playfair text-2xl font-bold text-accent-dark">
                    When works for you?
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setStep(1)}
                      className="font-dmsans text-[10px] font-bold text-text-muted hover:text-accent-pink uppercase tracking-widest py-1 px-2 border border-border-warm bg-white"
                    >
                      ← Back
                    </button>
                    <span className="font-dmsans text-[10px] bg-accent-pink-soft px-3 py-1 font-bold text-accent-pink uppercase tracking-widest">
                      STEP 2 of 4
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
                  
                  {/* Calendar Widget Container */}
                  <div className="lg:col-span-7 bg-white border border-border-warm/80 p-5 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
                    
                    {/* Calendar Month Header */}
                    <div className="flex justify-between items-center pb-4 border-b border-border-warm mb-4">
                      <button
                        onClick={handlePrevMonth}
                        aria-label="Previous Month"
                        className="p-1 px-3 border border-border-warm bg-bg-primary text-accent-dark hover:text-accent-pink transition"
                      >
                        ←
                      </button>
                      <h4 className="font-playfair text-base font-bold text-accent-dark tracking-wide">
                        {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                      </h4>
                      <button
                        onClick={handleNextMonth}
                        aria-label="Next Month"
                        className="p-1 px-3 border border-border-warm bg-bg-primary text-accent-dark hover:text-accent-pink transition"
                      >
                        →
                      </button>
                    </div>

                    {/* Week Header Labels */}
                    <div className="grid grid-cols-7 gap-1 font-dmsans text-[10px] font-medium tracking-wider text-accent-pink text-center mb-2">
                      {weekLabels.map((l) => (
                        <div key={l} className="py-2">{l}</div>
                      ))}
                    </div>

                    {/* Days grid cells */}
                    <div className="grid grid-cols-7 gap-1.5 text-center">
                      {daysGrid.map((day, idx) => {
                        if (day === null) {
                          return <div key={`empty-${idx}`} className="py-3 bg-transparent" />;
                        }

                        // Determine selection
                        const isDaySelected = selectedDate 
                          ? selectedDate.getDate() === day.dayNumber &&
                            selectedDate.getMonth() === day.date.getMonth() &&
                            selectedDate.getFullYear() === day.date.getFullYear()
                          : false;

                        return (
                          <div
                            key={`day-${day.dayNumber}`}
                            onClick={() => {
                              if (day.clickAllowed) {
                                setSelectedDate(day.date);
                                setSelectedTimeSlot(""); // Reset slot for new day
                              }
                            }}
                            className={`py-3 text-xs font-dmsans relative transition-all ${
                              isDaySelected
                                ? "bg-accent-pink text-white font-bold"
                                : day.isClosedText
                                ? "text-text-muted border border-dashed border-border-warm/60 bg-bg-primary/60 cursor-not-allowed text-opacity-50"
                                : day.isPastText
                                ? "text-text-muted opacity-30 cursor-not-allowed"
                                : "bg-white text-text-body hover:bg-accent-pink hover:text-white cursor-crosshair font-medium"
                            }`}
                          >
                            <span>{day.dayNumber}</span>
                            {/* Special closed label styling */}
                            {day.isClosedText && (
                              <span className="absolute bottom-1 right-1 text-[8px] opacity-70">×</span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Dynamic Key indicators */}
                    <div className="flex gap-4 items-center justify-start mt-6 pt-4 border-t border-border-warm/60 font-dmsans text-[10px] text-text-body">
                      <div className="flex items-center gap-1">
                        <div className="w-2.5 h-2.5 bg-accent-pink" /> <span>Selected</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2.5 h-2.5 border border-dashed border-border-warm/60 bg-bg-primary/60" /> <span>Closed (Sun/Mon)</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2.5 h-2.5 bg-white border border-border-warm" /> <span>Available</span>
                      </div>
                    </div>

                  </div>

                  {/* Hour slots selector column */}
                  <div className="lg:col-span-5 text-left">
                    <p className="font-dmsans text-[10px] font-bold text-accent-pink tracking-widest uppercase mb-3">
                      Selected Date Summary:
                    </p>
                    <div className="p-4 bg-bg-secondary border border-border-warm mb-6">
                      <p className="font-playfair text-lg font-bold text-accent-dark">
                        {selectedDate 
                          ? selectedDate.toLocaleDateString("en-GB", { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
                          : "No Date Selected"}
                      </p>
                      <p className="font-dmsans text-xs text-text-body mt-1">
                        Please touch/click an available date cell to bring up dynamic hour slots.
                      </p>
                    </div>

                    {/* Dynamic loading of hour slots */}
                    {selectedDate && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <p className="font-dmsans text-[10px] font-bold text-accent-dark tracking-widest uppercase">
                          Choose Available Hour Slot:
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {TIME_SLOTS.map((slot) => {
                            const isTimeSelected = selectedTimeSlot === slot;
                            return (
                              <button
                                key={slot}
                                onClick={() => setSelectedTimeSlot(slot)}
                                className={`py-3.5 px-2.5 font-dmsans text-xs border text-center transition-all ${
                                  isTimeSelected
                                    ? "bg-accent-pink text-white border-accent-pink font-bold"
                                    : "bg-white border-border-warm text-text-body hover:bg-bg-primary hover:border-accent-pink/50"
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </div>

                </div>

                <div className="p-4 bg-[#FDFAF7] border border-border-warm flex gap-3 mb-8">
                  <span className="text-accent-pink font-bold">⏱</span>
                  <p className="font-dmsans text-[11px] leading-relaxed text-text-body">
                    Can't find a slot that fits your timeline? Throw a direct message on Instagram to{" "}
                    <a
                      href="https://www.instagram.com/nailedbyasl_"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-bold text-accent-pink"
                    >
                      @nailedbyasl_
                    </a>{" "}
                    for premium emergency same-day slots (+£15).
                  </p>
                </div>

                {/* Next CTA */}
                <div className="flex justify-between border-t border-border-warm/50 pt-6">
                  <button
                    onClick={() => setStep(1)}
                    className="font-dmsans text-xs font-bold text-accent-dark hover:text-accent-pink uppercase tracking-widest py-4 bg-transparent outline-none border-none"
                  >
                    ← Back: Services
                  </button>
                  <button
                    disabled={!selectedDate || !selectedTimeSlot}
                    onClick={() => setStep(3)}
                    className={`font-dmsans text-[11px] font-bold tracking-widest uppercase px-10 py-4 cursor-crosshair ${
                      selectedDate && selectedTimeSlot
                        ? "bg-accent-pink text-white hover:bg-opacity-90 shadow-md"
                        : "bg-border-warm text-text-muted cursor-not-allowed"
                    }`}
                  >
                    Next Step: Client Info ➔
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: YOUR DETAILS */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="p-8 md:p-12 text-left"
              >
                <div className="mb-6 flex flex-wrap gap-2 items-center justify-between">
                  <h3 className="font-playfair text-2xl font-bold text-accent-dark">
                    Tell ASL a little about yourself
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setStep(2)}
                      className="font-dmsans text-[10px] font-bold text-text-muted hover:text-accent-pink uppercase tracking-widest py-1 px-2 border border-border-warm bg-white"
                    >
                      ← Back
                    </button>
                    <span className="font-dmsans text-[10px] bg-accent-pink-soft px-3 py-1 font-bold text-accent-pink uppercase tracking-widest">
                      STEP 3 of 4
                    </span>
                  </div>
                </div>

                {/* Form fields */}
                <div className="space-y-5 mb-8">
                  
                  {/* Full Name field */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="font-dmsans text-[10px] font-bold uppercase tracking-wider text-accent-dark flex items-center gap-1">
                      <User size={12} className="text-accent-pink" />
                      <span>Full Name: <span className="text-accent-pink">*</span></span>
                    </label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (e.target.value.trim().length >= 2) {
                          setErrors(prev => ({ ...prev, fullName: "" }));
                        }
                      }}
                      className="w-full bg-white border border-border-warm px-4 py-3 text-sm font-dmsans outline-none focus:border-accent-pink sharp-edges z-10"
                    />
                    {errors.fullName && (
                      <p className="font-dmsans text-[11px] text-accent-pink italic">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="font-dmsans text-[10px] font-bold uppercase tracking-wider text-accent-dark flex items-center gap-1">
                      <Phone size={12} className="text-accent-pink" />
                      <span>Phone Number (SMS confirmation): <span className="text-accent-pink">*</span></span>
                    </label>
                    <input
                      type="tel"
                      placeholder="Your mobile phone number"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (e.target.value.replace(/\D/g, "").length >= 10) {
                          setErrors(prev => ({ ...prev, phone: "" }));
                        }
                      }}
                      className="w-full bg-white border border-border-warm px-4 py-3 text-sm font-dmsans outline-none focus:border-accent-pink sharp-edges z-10"
                    />
                    {errors.phone && (
                      <p className="font-dmsans text-[11px] text-accent-pink italic">{errors.phone}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="font-dmsans text-[10px] font-bold uppercase tracking-wider text-accent-dark flex items-center gap-1">
                      <Mail size={12} className="text-accent-pink" />
                      <span>Email Address: <span className="text-accent-pink">*</span></span>
                    </label>
                    <input
                      type="email"
                      placeholder="Your email address"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value)) {
                          setErrors(prev => ({ ...prev, email: "" }));
                        }
                      }}
                      className="w-full bg-white border border-border-warm px-4 py-3 text-sm font-dmsans outline-none focus:border-accent-pink sharp-edges z-10"
                    />
                    {errors.email && (
                      <p className="font-dmsans text-[11px] text-accent-pink italic">{errors.email}</p>
                    )}
                  </div>

                  {/* Nail Inspo / Notes */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="font-dmsans text-[10px] font-bold uppercase tracking-wider text-text-body flex items-center gap-1">
                      <Sparkles size={12} className="text-accent-pink" />
                      <span>Nail design specifications / organic requests (Optional):</span>
                    </label>
                    <textarea
                      placeholder="Any specific design requests, Pinterest links, health conditions, or nail queries for ASL to know before you arrive?"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-white border border-border-warm px-4 py-3 text-sm font-dmsans outline-none focus:border-accent-pink sharp-edges z-10"
                    />
                  </div>

                </div>

                {/* Step controls */}
                <div className="flex justify-between border-t border-border-warm/50 pt-6">
                  <button
                    onClick={() => setStep(2)}
                    className="font-dmsans text-xs font-bold text-accent-dark hover:text-accent-pink uppercase tracking-widest py-4 bg-transparent outline-none border-none"
                  >
                    ← Back: Date & Time
                  </button>
                  <button
                    onClick={handleNextStep3}
                    className="font-dmsans text-[11px] font-bold tracking-widest uppercase px-10 py-4 bg-accent-pink text-white hover:bg-opacity-90 shadow-md cursor-crosshair"
                  >
                    Next Step: Summary & Confirm ➔
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: CONFIRMATION SUMMARY */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="p-8 md:p-12 text-left"
              >
                <div className="mb-6 flex flex-wrap gap-2 items-center justify-between">
                  <h3 className="font-playfair text-2xl font-bold text-accent-dark">
                    Here is your booking summary
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setStep(3)}
                      className="font-dmsans text-[10px] font-bold text-text-muted hover:text-accent-pink uppercase tracking-widest py-1 px-2 border border-border-warm bg-white"
                    >
                      ← Back
                    </button>
                    <span className="font-dmsans text-[10px] bg-accent-pink-soft px-3 py-1 font-bold text-accent-pink uppercase tracking-widest">
                      STEP 4 of 4
                    </span>
                  </div>
                </div>

                {/* Final Summary Layout Sheet */}
                <div className="border border-accent-pink/40 bg-[#FDFAF7] p-6 md:p-8 relative mb-8">
                  <div className="absolute top-4 right-6 font-bebas text-accent-pink tracking-widest text-xs font-bold bg-accent-pink-soft px-3 py-1">
                    ✦ REQUEST SUMMARY
                  </div>

                  <div className="space-y-6 pt-4">
                    {/* Category & Sub */}
                    <div className="flex justify-between items-start border-b border-border-warm pb-4">
                      <div>
                        <span className="font-dmsans text-[9px] uppercase tracking-wider text-text-muted">PRESELECTED SERVICE</span>
                        <h4 className="font-playfair font-bold text-accent-dark text-lg md:text-xl mt-0.5">
                          {selectedCategory?.name} — <span className="italic font-medium text-accent-pink">{selectedSubService?.name}</span>
                        </h4>
                        <p className="font-dmsans text-xs text-text-body mt-1 max-w-xl opacity-90">
                          {selectedSubService?.description}
                        </p>
                      </div>
                      <button
                        onClick={() => setStep(1)}
                        className="font-dmsans text-[10px] bg-white border border-border-warm hover:text-accent-pink px-2.5 py-1 uppercase tracking-wider font-bold"
                      >
                        Edit
                      </button>
                    </div>

                    {/* Schedule Block */}
                    <div className="flex justify-between items-center border-b border-border-warm pb-4">
                      <div>
                        <span className="font-dmsans text-[9px] uppercase tracking-wider text-text-muted">TIMING SLOT</span>
                        <p className="font-dmsans font-bold text-accent-dark text-sm md:text-base mt-0.5 flex items-center gap-1.5">
                          <Calendar size={13} className="text-accent-pink" />
                          <span>
                            {selectedDate?.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" })}
                          </span>
                        </p>
                        <p className="font-dmsans text-xs text-text-body flex items-center gap-1.5 mt-1">
                          <Clock size={13} className="text-accent-pink" />
                          <span>Starting exactly at: <strong className="text-accent-dark font-medium">{selectedTimeSlot}</strong> ({selectedSubService?.duration})</span>
                        </p>
                      </div>
                      <button
                        onClick={() => setStep(2)}
                        className="font-dmsans text-[10px] bg-white border border-border-warm hover:text-accent-pink px-2.5 py-1 uppercase tracking-wider font-bold"
                      >
                        Edit
                      </button>
                    </div>

                    {/* Client contact details */}
                    <div className="flex justify-between items-start border-b border-border-warm pb-4">
                      <div>
                        <span className="font-dmsans text-[9px] uppercase tracking-wider text-text-muted">CLIENT RECORD</span>
                        <h5 className="font-dmsans text-sm font-bold text-accent-dark mt-0.5">
                          {fullName}
                        </h5>
                        <p className="font-dmsans text-xs text-text-body flex flex-wrap gap-x-4 gap-y-1 mt-1">
                          <span>📱 {phone}</span>
                          <span>✉️ {email}</span>
                        </p>
                        {notes && (
                          <p className="font-dmsans text-xs text-text-body italic bg-white p-2.5 border border-border-warm/60 mt-3 max-w-xl">
                            "Inspo Notes: {notes}"
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => setStep(3)}
                        className="font-dmsans text-[10px] bg-white border border-border-warm hover:text-accent-pink px-2.5 py-1 uppercase tracking-wider font-bold"
                      >
                        Edit
                      </button>
                    </div>

                    {/* Deposit warning footer */}
                    <div className="bg-[#FFE4EF]/30 p-4 border border-accent-pink/10 flex items-start gap-3">
                      <AlertTriangle size={18} className="text-accent-pink mt-0.5 flex-shrink-0" />
                      <div>
                        <h6 className="font-dmsans text-[11px] font-bold tracking-wider text-accent-pink uppercase mb-1">
                          £15 Non-Refundable Deposit Required
                        </h6>
                        <p className="font-dmsans text-xs text-text-body leading-relaxed">
                          Your slot is not locked or guaranteed. ASL will review this submission and text payment details. If transfer isn't complete within a few hours, the reservation is dynamically dropped.
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Booking Policy Aggressive Checkbox Consent */}
                <div className="mb-8 p-4 bg-white border border-border-warm flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0">
                    <input
                      type="checkbox"
                      id="policyVerify"
                      checked={policyAccepted}
                      onChange={(e) => setPolicyAccepted(e.target.checked)}
                      className="w-5 h-5 accent-accent-pink cursor-crosshair"
                    />
                  </div>
                  <div>
                    <label htmlFor="policyVerify" className="font-dmsans text-xs leading-relaxed text-text-body block">
                      I have explicitly read and agree to all provisions of the{" "}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          setIsPolicyModalOpen(true);
                        }}
                        className="underline text-accent-pink font-bold hover:text-opacity-80 inline-block focus:outline-none cursor-crosshair"
                      >
                        Nailed by ASL Booking Policy
                      </button>
                      . I understand that remaining balances must be rendered in cash only on-the-day.
                    </label>
                  </div>
                </div>

                {/* Final Submit action button */}
                <div className="border-t border-border-warm/60 pt-6">
                  <button
                    disabled={!policyAccepted}
                    onClick={() => setStep(5)}
                    className={`w-full py-5 text-center font-bebas text-2xl tracking-widest uppercase transition-all duration-300 cursor-crosshair ${
                      policyAccepted
                        ? "bg-accent-pink text-white hover:bg-[#C0144F] shadow-lg"
                        : "bg-border-warm text-text-muted cursor-not-allowed"
                    }`}
                  >
                    Submit Booking Request ➔
                  </button>
                  <p className="font-dmsans text-[10px] text-text-muted text-center mt-3 uppercase tracking-wider">
                    Secure transmission via ASL Studio API
                  </p>
                </div>
              </motion.div>
            )}

            {/* STEP 5: SUCCESS BLOCK */}
            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-12 text-center flex flex-col items-center justify-center min-h-[500px]"
              >
                {/* Checkmark animate effect wrapper */}
                <div className="w-20 h-20 rounded-full bg-accent-pink-soft flex items-center justify-center text-accent-pink mb-6 animate-bounce shadow-md">
                  <Check size={40} className="stroke-[3.5]" />
                </div>

                <span className="font-dmsans text-xs tracking-[0.25em] text-accent-pink font-bold uppercase mb-2">
                  ✦ CONFIRMED TRANSMISSION
                </span>
                
                <h3 className="font-bebas text-5xl md:text-7xl text-accent-pink tracking-wider mb-2 leading-none">
                  YOU'RE ON THE LIST.
                </h3>
                
                <p className="font-cormorant italic text-xl md:text-2xl text-accent-dark mb-4">
                  "ASL has received your booking request!"
                </p>

                <p className="font-dmsans text-sm text-text-body max-w-lg leading-relaxed mb-8">
                  She will match your request details shortly to approve the date and time, and shoot a text message containing the deposit transfer directions directly to your registered mobile (<strong>{phone}</strong>). Take absolute care of your phone over the next few hours! 📱
                </p>

                <div className="p-4 border border-border-warm bg-bg-secondary w-full max-w-md text-left mb-8 text-xs font-dmsans text-text-body space-y-1">
                  <p><strong>Client:</strong> {fullName}</p>
                  <p><strong>Set Requested:</strong> {selectedSubService?.name} (Starting at £{selectedSubService?.price})</p>
                  <p><strong>Arranged Timing:</strong> {selectedDate?.toLocaleDateString("en-GB", { weekday: "long", day: "numeric" })} at {selectedTimeSlot}</p>
                  <p className="text-accent-pink font-bold pt-1.5 border-t border-border-warm mt-1.5 flex gap-1">
                    <span>⚠️</span> Keep an eye on text messages for payment guidance!
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md">
                  <button
                    onClick={resetAll}
                    className="w-full sm:w-1/2 p-3 font-dmsans text-xs font-bold uppercase tracking-widest border border-accent-dark text-accent-dark hover:border-accent-pink hover:text-accent-pink transition cursor-crosshair bg-white sharp-edges"
                  >
                    ← Back to Home
                  </button>
                  <a
                    href="https://www.instagram.com/nailedbyasl_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-1/2 p-3 text-center bg-accent-pink text-white font-dmsans text-xs font-bold uppercase tracking-widest hover:bg-opacity-95 shadow-md flex items-center justify-center gap-1.5 cursor-crosshair"
                  >
                    Follow on Instagram ➔
                  </a>
                </div>

                <p className="font-dmsans text-[11px] text-text-muted italic mt-8">
                  Didn't receive a connection text within 24 hours? Direct message her on Instagram @nailedbyasl_
                </p>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>

      {/* Booking Policy Modal Overlay */}
      <AnimatePresence>
        {isPolicyModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-accent-dark/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white border border-border-warm shadow-[0_24px_60px_rgba(0,0,0,0.15)] max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            >
              <div className="p-6 md:p-8 border-b border-border-warm flex justify-between items-center sticky top-0 bg-white z-10 text-left">
                <div>
                  <span className="font-dmsans text-[9px] font-bold text-accent-pink uppercase tracking-widest block">
                    STUDIO PROTOCOL RULES
                  </span>
                  <h4 className="font-playfair text-xl font-bold text-accent-dark">
                    Booking Policy & General Conduct
                  </h4>
                </div>
                <button
                  onClick={() => setIsPolicyModalOpen(false)}
                  className="p-1 text-text-body hover:text-accent-pink"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 md:p-8 text-left space-y-6 font-dmsans text-[13px] md:text-sm text-text-body leading-relaxed">
                {POLICIES_DATA.map((p) => (
                  <div key={p.id} className="border-b border-border-warm/45 pb-4">
                    <p className="font-bold text-accent-dark font-playfair text-[15px] flex items-center gap-2 mb-1.5">
                      <span className="text-lg leading-none">{p.icon}</span>
                      <span>{p.title}</span>
                    </p>
                    <p>{p.description}</p>
                  </div>
                ))}
              </div>

              <div className="p-6 md:p-8 border-t border-border-warm bg-bg-primary text-right sticky bottom-0 z-10 flex gap-4 justification-end items-center">
                <span className="font-dmsans text-[11px] text-text-muted uppercase font-bold tracking-wider mr-auto hidden sm:inline-block">
                  ✓ Certified ASL Protocol
                </span>
                <button
                  onClick={() => {
                    setPolicyAccepted(true);
                    setIsPolicyModalOpen(false);
                  }}
                  className="p-3 bg-accent-pink text-white text-xs font-bold uppercase tracking-wider hover:bg-opacity-95"
                >
                  Accept Policy & Continue Checkbox
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
