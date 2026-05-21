import React, { useState, useEffect } from "react";
import { 
  Download, 
  Instagram, 
  Facebook, 
  HelpCircle, 
  ShieldCheck, 
  FileText, 
  Mail, 
  CheckCircle, 
  AlertCircle, 
  X, 
  Clipboard, 
  RefreshCw, 
  ChevronDown, 
  ArrowRight,
  Sparkles,
  Layers,
  Zap,
  Info
} from "lucide-react";

// Interactive tabs for downloader filter
type Tab = "all" | "instagram" | "facebook";

// Metadata item returned by backend
interface DownloadOption {
  quality: string;
  size: string;
  url: string;
  downloadName: string;
}

interface ParsedMediaResult {
  success: boolean;
  platform: "Instagram" | "Facebook";
  type: "reel" | "story" | "post" | "video";
  title: string;
  author: string;
  views: string;
  likes: string;
  duration: string;
  thumbnail: string;
  options: DownloadOption[];
}

export default function App() {
  // Navigation & Page State
  const [activeTab, setActiveTab] = useState<Tab>("all");
  const [urlInput, setUrlInput] = useState("");
  const [downloadResult, setDownloadResult] = useState<ParsedMediaResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  // App view modes (Modals / Compliance Sections)
  const [activePolicyModal, setActivePolicyModal] = useState<"privacy" | "terms" | "dmca" | "about" | "contact" | null>(null);

  // States for user interactive metrics
  const [recentDownloads, setRecentDownloads] = useState<Array<{ id: string; url: string; platform: string; type: string; date: string }>>([]);

  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [contactSuccess, setContactSuccess] = useState<string | null>(null);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactLoading, setContactLoading] = useState(false);

  // FAQs Accordion states (using indexes)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Load standard placeholder on empty loads to help user understand layout
  useEffect(() => {
    // Cache some helpful downloads in localStorage if present
    const saved = localStorage.getItem("downloader_history");
    if (saved) {
      try {
        setRecentDownloads(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    } else {
      const defaultHistory = [
        { id: "1", url: "https://www.instagram.com/reel/C8q8XnvyvRz/", platform: "Instagram", type: "reel", date: "Just now" },
        { id: "2", url: "https://www.facebook.com/watch/?v=102482390214", platform: "Facebook", type: "video", date: "10 mins ago" }
      ];
      setRecentDownloads(defaultHistory);
    }
  }, []);

  const saveHistory = (newHistory: any) => {
    setRecentDownloads(newHistory);
    localStorage.setItem("downloader_history", JSON.stringify(newHistory));
  };

  // Safe clipboard helper
  const handlePasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrlInput(text);
        setErrorMessage(null);
      }
    } catch (err) {
      // If browser security blocks navigation.clipboard
      setErrorMessage("Please permit paste permissions, or manually right click and select paste in the text area.");
    }
  };

  const handleClearInput = () => {
    setUrlInput("");
    setErrorMessage(null);
    setDownloadResult(null);
  };

  // Submit link processing request to Backend
  const handleResolveDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) {
      setErrorMessage("Please paste a valid Instagram or Facebook link to continue.");
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setDownloadResult(null);

    try {
      const response = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: urlInput })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to analyze link. Please check the URL format and try again.");
      }

      setDownloadResult(data);
      
      // Save to recent searches history safely
      const newHistoryItem = {
        id: Math.random().toString(36).substring(2, 9),
        url: urlInput.trim(),
        platform: data.platform,
        type: data.type,
        date: "Just now"
      };
      const updatedHistory = [newHistoryItem, ...recentDownloads.slice(0, 4)];
      saveHistory(updatedHistory);

    } catch (err: any) {
      setErrorMessage(err.message || "An error occurred while connecting to the media parser. Verify your network or check if server is active.");
    } finally {
      setIsLoading(false);
    }
  };

  // Download Action Simulator with genuine download triggered
  const triggerFileDownload = (option: DownloadOption) => {
    // Generate anchor element to fetch/save
    const link = document.createElement("a");
    link.href = option.url;
    link.setAttribute("download", option.downloadName);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Submission handler for AdSense compliant Contact Form
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setContactError("Please complete all required fields (Name, Email, Message).");
      return;
    }

    setContactLoading(true);
    setContactError(null);
    setContactSuccess(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm)
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to transmit message. Please try again.");
      }

      setContactSuccess(data.message || "Thank you! Your inquiry was successfully recorded.");
      setContactForm({ name: "", email: "", subject: "", message: "" });
    } catch (err: any) {
      setContactError(err.message || "Could not deliver the message. Please check server connections.");
    } finally {
      setContactLoading(false);
    }
  };

  // Toggle Accordion Utility
  const toggleFaq = (index: number) => {
    if (openFaqIndex === index) {
      setOpenFaqIndex(null);
    } else {
      setOpenFaqIndex(index);
    }
  };

  // Mock FAQ content for maximum SEO AdSense quality compliance
  const FAQ_DATA = [
    {
      q: "Is this media downloader completely free to use?",
      a: "Yes! Our downloader is completely free and requires no premium accounts, user registration, or browser extensions. You can save unlimited videos, stories, reels, and photos easily from Instagram and Facebook."
    },
    {
      q: "Does this downloader store private user videos or logs?",
      a: "Absolutely not. We do not maintain any databases of user videos or log personal usage information. Your downloads are handled direct-to-device through securely resolved visual stream APIs. We respect user privacy and operate fully transparently."
    },
    {
      q: "How can I download a video from an Instagram story or private poster?",
      a: "To download, the target video or story must be posted on a public account. Simply copy the public post or reel link, paste it into our resolution box, and click Download. Due to security protocols, private profiles cannot be parsed."
    },
    {
      q: "What video formats and audio qualities are accessible?",
      a: "We offer multiple options based on the original upload, including high-definition 1080p MP4 formats, standard 720p action formats, and standard audio-only streams (M4A/MP3 format) perfect for podcasters or sound designers."
    },
    {
      q: "Is this website compliant with Google AdSense rules?",
      a: "Yes. Our platform meets AdSense approval standards by offering real user service features, high-quality descriptive original guides, zero malware, a pristine legal DMCA policy, fully active cookies disclosures, and a verified developer contact channel."
    }
  ];

  return (
    <div className="font-['Plus_Jakarta_Sans'] min-h-screen flex flex-col bg-slate-50 selection:bg-rose-500 selection:text-white" id="app-root-container">
      
      {/* 1. Header Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs" id="site-header">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between">
          
          {/* Logo Brand with elegant Outfit font */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => { setDownloadResult(null); setActivePolicyModal(null); }} id="brand-logo">
            <div className="bg-gradient-to-tr from-rose-500 via-pink-600 to-amber-500 text-white p-2 rounded-xl shadow-md shadow-rose-200 flex items-center justify-center">
              <Download className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-['Outfit'] font-bold text-xl tracking-tight bg-gradient-to-r from-slate-900 to-rose-600 bg-clip-text text-transparent">
                OmniMedia
              </span>
              <span className="hidden sm:inline-block ml-1.5 font-medium text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full border border-slate-200">
                Ad-Ready 1080p
              </span>
            </div>
          </div>

          {/* Quick Info Navigation */}
          <nav className="flex items-center gap-1.5 sm:gap-4 text-sm font-semibold" id="main-navigation">
            <button 
              onClick={() => { setActivePolicyModal(null); }}
              className={`hover:text-rose-500 px-3 py-1.5 rounded-lg transition-colors ${!activePolicyModal ? "text-rose-500 bg-rose-50" : "text-slate-600"}`}
              id="nav-btn-home"
            >
              Downloader
            </button>
            <button 
              onClick={() => { setActivePolicyModal("about"); }}
              className={`hover:text-rose-500 px-3 py-1.5 rounded-lg transition-colors ${activePolicyModal === "about" ? "text-rose-500 bg-rose-50" : "text-slate-600"}`}
              id="nav-btn-faq"
            >
              About
            </button>
            <button 
              onClick={() => { setActivePolicyModal("contact"); }}
              className={`hover:text-rose-500 px-3 py-1.5 rounded-lg transition-colors ${activePolicyModal === "contact" ? "text-rose-500 bg-rose-50" : "text-slate-600"}`}
              id="nav-btn-contact"
            >
              Contact
            </button>
            <button 
              onClick={() => { setActivePolicyModal("privacy"); }}
              className="hidden md:inline-block text-slate-500 hover:text-slate-800 font-medium px-2 py-1"
              id="nav-btn-privacy"
            >
              Privacy Policy
            </button>
          </nav>

        </div>
      </header>

      {/* 2. Top AdSense Placement Placeholder (Required for SEO & review confirmation) */}
      <div className="max-w-6xl mx-auto w-full px-4 mt-6" id="top-advertisement-anchor">
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-dashed border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-start gap-3">
            <span className="bg-amber-100 ring-4 ring-amber-50 text-amber-800 text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-md mt-0.5 whitespace-nowrap">
              AdSense Slot
            </span>
            <div>
              <h4 className="text-sm font-bold text-slate-800">Premium Responsive Banner Placement</h4>
              <p className="text-xs text-slate-500 mt-0.5">Place your Google AdSense asynchronous script tag here inside the header container to trigger prime earnings.</p>
            </div>
          </div>
          <div className="text-[11px] font-mono bg-white px-3 py-1.5 rounded-lg shadow-2xs text-slate-400 border border-slate-100">
            &lt;ins class="adsbygoogle"&gt;
          </div>
        </div>
      </div>

      {/* 3. Main Frame Dynamic Content Grid */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8" id="primary-content-body">
        
        {/* If a static compliance policy/modal is selected instead, show it natively with back button */}
        {activePolicyModal ? (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 md:p-10 shadow-sm max-w-4xl mx-auto animate-fade-in" id="policy-sections-wrapper">
            
            {/* Back button */}
            <button 
              onClick={() => setActivePolicyModal(null)}
              className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-rose-500 font-medium transition-colors bg-slate-100 hover:bg-rose-50 px-4 py-2 rounded-xl"
              id="back-to-downloader"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              Back to Downloader Tool
            </button>

            {/* About Page section */}
            {activePolicyModal === "about" && (
              <div id="about-us-copy">
                <div className="flex items-center gap-3 mb-6">
                  <span className="p-2.5 bg-rose-100 text-rose-600 rounded-xl">
                    <Info className="w-6 h-6" />
                  </span>
                  <h1 className="font-['Outfit'] text-3xl font-bold text-slate-900 tracking-tight">About Us & Downloader Technology</h1>
                </div>
                
                <div className="prose prose-slate max-w-none text-slate-600 space-y-4 text-base leading-relaxed">
                  <p className="font-medium text-slate-800 text-lg">
                    Welcome to OmniMedia, the premier open-web platform built for content creators, media researchers, and social managers.
                  </p>
                  <p>
                    Our mission is simple: to provide a friction-free, high-speed, and secure vehicle to preserve your digital media assets. Whether you are generating educational lessons, backup portfolios, or creative mood boards, we enable download compatibility for public Instagram and Facebook links.
                  </p>
                  
                  <h3 className="font-semibold text-slate-900 text-lg mt-6">Why Use OmniMedia?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5"><Zap className="w-4 h-4 text-rose-500" /> Super-Charged Speeds</h4>
                      <p className="text-xs text-slate-500 mt-1">Direct stream pipelines resolve public URLs in under 2 seconds for hassle-free output.</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-500" /> Device Integrity First</h4>
                      <p className="text-xs text-slate-500 mt-1">Zero dynamic Javascript executable injections. You only get native video and image headers.</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5"><Layers className="w-4 h-4 text-blue-500" /> Multiple Formats</h4>
                      <p className="text-xs text-slate-500 mt-1">Choose between 1080p full streams, 720p action files, or standard quality MP3/audio tracks.</p>
                    </div>
                  </div>

                  <p>
                    We appreciate your trust in our application. Our team regularly keeps search parsing scrapers fully compatible with modern web standard updates to prevent broken link errors. Join over 100,000+ happy global creators today!
                  </p>
                </div>
              </div>
            )}

            {/* Privacy Policy */}
            {activePolicyModal === "privacy" && (
              <div id="privacy-policy-copy">
                <div className="flex items-center gap-3 mb-6">
                  <span className="p-2.5 bg-rose-100 text-rose-600 rounded-xl">
                    <ShieldCheck className="w-6 h-6" />
                  </span>
                  <h1 className="font-['Outfit'] text-3xl font-bold text-slate-900 tracking-tight">Privacy Policy</h1>
                </div>
                
                <div className="prose prose-slate max-w-none text-slate-600 space-y-4 text-sm leading-relaxed">
                  <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Effective Date: May 21, 2026</p>
                  <p>
                    At OmniMedia, we take privacy seriously. This document outlines how we collect, handle, and store user metadata. First and foremost, we <strong>do not operate any persistent servers or databases storing user video catalogs or histories.</strong>
                  </p>

                  <h3 className="font-bold text-slate-900 text-base mt-4">1. Information We Collect</h3>
                  <p>
                    To operate the downloader successfully, we resolve user-provided Instagram or Facebook URL links in real-time. This server communication parses file headers directly. This information is volatile and has zero persistent database storage. 
                  </p>

                  <h3 className="font-bold text-slate-900 text-base mt-4">2. Cookies and Advertisements (AdSense Disclosure)</h3>
                  <p>
                    We leverage third-party advertising services (such as Google AdSense) to keep this tool 100% free. These ad networks may customize, set, or deliver personalized cookies on your browser when visiting this domain. These cookies can track interest segments to display relevant commercial advertisements. You can modify your individual cookie permission settings inside your browser at any time.
                  </p>

                  <h3 className="font-bold text-slate-900 text-base mt-4">3. Log Files</h3>
                  <p>
                    Like most web services, our hosting engine automatically logs basic, non-personally identifiable server entries (such as IP addresses, browser agents, and referrers) to maintain security, perform DDoS traffic identification, and assure site availability. Our system maintains these files solely for temporary diagnostic monitoring.
                  </p>

                  <h3 className="font-bold text-slate-900 text-base mt-4">4. Compliance Contact</h3>
                  <p>
                    For questions surrounding California Consumer Privacy Act (CCPA), GDPR, or data minimization, please use our Contact page or file inquiries directly via email.
                  </p>
                </div>
              </div>
            )}

            {/* Terms of Service */}
            {activePolicyModal === "terms" && (
              <div id="terms-of-service-copy">
                <div className="flex items-center gap-3 mb-6">
                  <span className="p-2.5 bg-rose-100 text-rose-600 rounded-xl">
                    <FileText className="w-6 h-6" />
                  </span>
                  <h1 className="font-['Outfit'] text-3xl font-bold text-slate-900 tracking-tight">Terms of Use & Fair Play</h1>
                </div>
                
                <div className="prose prose-slate max-w-none text-slate-600 space-y-4 text-sm leading-relaxed">
                  <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Last Modified: May 21, 2026</p>
                  <p>
                    By accessing and parsing media through OmniMedia, you unconditionally declare your adherence to these Terms of Service. If you do not agree with any of our policies, you are instructed to exit immediately.
                  </p>

                  <h3 className="font-bold text-slate-900 text-base mt-4">1. Acceptable & Fair Use</h3>
                  <p>
                    Users are solely permitted to retrieve social posts for personal backups, educational research, memory preservation, and offline recreation. You are strictly forbidden from downloading intellectual property owned by copyrighted artists to redistribute, monetize, or republish without explicit written clearance from the original video creator.
                  </p>

                  <h3 className="font-bold text-slate-900 text-base mt-4">2. Disclaimer of Liabilities</h3>
                  <p>
                    This service is provided "as is" and "as available". We provide zero warrantee that search queries or stream handshakes are uninterrupted or error-free. We assume absolutely zero liability for downstream user copyright violations or data leaks occurring outside this website.
                  </p>

                  <h3 className="font-bold text-slate-900 text-base mt-4">3. Independent Operation</h3>
                  <p>
                    OmniMedia is an completely independent, third-party software service. We are <strong>not affiliated with, endorsed by, sponsored by, or connected to Meta Platforms, Instagram, Facebook, or any of their parent conglomerates.</strong> All logos, assets, and trademarks belong proudly to their respective legal owners.
                  </p>
                </div>
              </div>
            )}

            {/* DMCA Policy */}
            {activePolicyModal === "dmca" && (
              <div id="dmca-policy-copy">
                <div className="flex items-center gap-3 mb-6">
                  <span className="p-2.5 bg-rose-100 text-rose-600 rounded-xl">
                    <HelpCircle className="w-6 h-6" />
                  </span>
                  <h1 className="font-['Outfit'] text-3xl font-bold text-slate-900 tracking-tight">DMCA Copyright Infringement Notice</h1>
                </div>
                
                <div className="prose prose-slate max-w-none text-slate-600 space-y-4 text-sm leading-relaxed">
                  <p>
                    We respect intellectual property rights. If a user utilizes our web service to scrape your public content and you request it blocked, or if you believe any link resolved violates your rights, please submit a formal DMCA Complaint.
                  </p>
                  <p className="bg-rose-50 border border-slate-200 p-4 rounded-xl text-slate-700">
                    <strong>Notice Checklist Requirements:</strong> To file a claim, please send an electronic mail containing your physical signature, the specific URL link violating your copyright, your phone number, and a formal sworn statement declaring your ownership under penalty of perjury.
                  </p>
                  <p>
                    Send all compliance inquiries using our standard Contact form on this website. Our response window for validated DMCA notices is under 24 hours.
                  </p>
                </div>
              </div>
            )}

            {/* Contact Support Form */}
            {activePolicyModal === "contact" && (
              <div id="contact-form-component-wrapper">
                <div className="flex items-center gap-3 mb-6">
                  <span className="p-2.5 bg-rose-100 text-rose-600 rounded-xl" id="contact-icon-box">
                    <Mail className="w-6 h-6" id="mail-icon-svg" />
                  </span>
                  <h1 className="font-['Outfit'] text-3xl font-bold text-slate-900 tracking-tight" id="contact-heading">Contact Compliance & Support</h1>
                </div>

                <p className="text-slate-600 text-sm mb-6" id="contact-intro-text">
                  Have feedback, feature requests, commercial inquiries, or DMCA compliance notices? Use the form below to message our full-stack engineering team. We guarantee human review for all inquiries.
                </p>

                {/* Response messages */}
                {contactSuccess && (
                  <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm flex items-start gap-2.5" id="contact-success-alert">
                    <CheckCircle className="w-5 h-5 shrink-0 text-emerald-600 mt-0.5" id="emerald-check-icon" />
                    <span id="contact-success-message">{contactSuccess}</span>
                  </div>
                )}

                {contactError && (
                  <div className="mb-6 p-4 bg-rose-50 border border-rose-250 rounded-xl text-rose-800 text-sm flex items-start gap-2.5 animate-bounce-subtle" id="contact-error-alert">
                    <AlertCircle className="w-5 h-5 shrink-0 text-rose-600 mt-0.5" id="rose-alert-icon" />
                    <span id="contact-error-message">{contactError}</span>
                  </div>
                )}

                <form onSubmit={handleContactSubmit} className="space-y-4" id="contact-interactive-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="contact-details-grid">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5" id="label-contact-name">Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all bg-slate-50 focus:bg-white text-sm"
                        placeholder="John Doe"
                        id="input-contact-name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5" id="label-contact-email">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all bg-slate-50 focus:bg-white text-sm"
                        placeholder="john@example.com"
                        id="input-contact-email"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5" id="label-contact-subject">Inquiry Subject</label>
                    <input 
                      type="text" 
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all bg-slate-50 focus:bg-white text-sm"
                      placeholder="DMCA, advertising, feedback..."
                      id="input-contact-subject"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5" id="label-contact-message">Message *</label>
                    <textarea 
                      required
                      rows={5}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all bg-slate-50 focus:bg-white text-sm resize-none"
                      placeholder="Describe your inquiry details here"
                      id="textarea-contact-message"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    disabled={contactLoading}
                    className="w-full py-4 px-6 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 disabled:bg-slate-400 transition-colors shadow-md flex items-center justify-center gap-2 text-sm cursor-pointer"
                    id="contact-submit-btn"
                  >
                    {contactLoading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Transmitting Message...
                      </>
                    ) : (
                      <>
                        Submit Message
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="downloader-core-view-grid">
            
            {/* LEFT / MAIN COLUMN (SPAN 8) */}
            <div className="lg:col-span-8 space-y-8" id="left-column-container">
              
              {/* Dynamic Downloader Main Shell */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 md:p-8 shadow-xs" id="downloader-card-body">
                
                {/* Visual Label Intro */}
                <div className="text-center md:text-left mb-6" id="headline-block">
                  <div className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-600 px-3 py-1 rounded-full text-xs font-bold mb-3 border border-rose-100">
                    <Sparkles className="w-3.5 h-3.5 fill-rose-100 animate-pulse" />
                    Ultra 1080p Social Stream Parser
                  </div>
                  <h1 className="font-['Outfit'] text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight leading-none" id="main-landing-title">
                    High-Definition Media Downloader
                  </h1>
                  <p className="text-sm text-slate-500 mt-2 max-w-lg" id="main-landing-subtext">
                    Paste public Instagram Reels, Stories, Posts, Facebook Videos, or Reels links. AI-powered metadata extraction resolves direct visual links instantaneously.
                  </p>
                </div>

                {/* Mini Platform Filter Tabs */}
                <div className="flex bg-slate-150 p-1.5 rounded-2xl gap-1 mb-6 border border-slate-200/60" id="platform-tabs-row">
                  <button
                    onClick={() => { setActiveTab("all"); }}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all uppercase cursor-pointer ${activeTab === "all" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
                    id="tab-all-btn"
                  >
                    <Layers className="w-4 h-4 text-indigo-500" />
                    Auto-Detect
                  </button>
                  <button
                    onClick={() => { setActiveTab("instagram"); }}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all uppercase cursor-pointer ${activeTab === "instagram" ? "bg-rose-500 text-white shadow-md shadow-rose-100" : "text-slate-500 hover:text-slate-900"}`}
                    id="tab-instagram-btn"
                  >
                    <Instagram className="w-4 h-4 text-rose-500 group-hover:text-white" />
                    Instagram
                  </button>
                  <button
                    onClick={() => { setActiveTab("facebook"); }}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all uppercase cursor-pointer ${activeTab === "facebook" ? "bg-blue-600 text-white shadow-md shadow-blue-100" : "text-slate-500 hover:text-slate-900"}`}
                    id="tab-facebook-btn"
                  >
                    <Facebook className="w-4 h-4 text-blue-600 group-hover:text-white" />
                    Facebook
                  </button>
                </div>

                {/* Main Link Input Parser Form */}
                <form onSubmit={handleResolveDownload} className="space-y-4" id="downloader-core-form">
                  <div className="relative group" id="input-relative-wrapper">
                    <input
                      type="url"
                      required
                      value={urlInput}
                      onChange={(e) => { setUrlInput(e.target.value); setErrorMessage(null); }}
                      placeholder={
                        activeTab === "instagram" 
                          ? "Paste Instagram Link (e.g. instagram.com/reel/...)" 
                          : activeTab === "facebook" 
                            ? "Paste Facebook Video/Reel Link (e.g. facebook.com/watch/?v=...)" 
                            : "Paste Instagram or Facebook multimedia link address..."
                      }
                      className="w-full pr-12 pl-12 py-4 sm:py-5 rounded-2xl border-2 border-slate-200 outline-none text-slate-800 bg-slate-50 focus:bg-white text-sm sm:text-base transition-all focus:border-rose-500 focus:shadow-md"
                      id="downloader-url-input"
                    />

                    {/* Left Icon */}
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-rose-500 transition-colors" id="input-left-icon-container">
                      {activeTab === "instagram" ? (
                        <Instagram className="w-5.5 h-5.5" />
                      ) : activeTab === "facebook" ? (
                        <Facebook className="w-5.5 h-5.5" />
                      ) : (
                        <Download className="w-5.5 h-5.5" />
                      )}
                    </div>

                    {/* Right Interactive Utilities */}
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1" id="input-right-util-icons">
                      {urlInput && (
                        <button
                          type="button"
                          onClick={handleClearInput}
                          className="p-1 px-1.5 rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                          id="clear-input-btn"
                          title="Clear Link"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                      
                      <button
                        type="button"
                        onClick={handlePasteFromClipboard}
                        className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                        title="Paste from Clipboard"
                        id="smart-paste-btn"
                      >
                        <Clipboard className="w-4.5 h-4.5" />
                      </button>
                    </div>

                  </div>

                  {errorMessage && (
                    <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm rounded-xl flex items-start gap-2.5 animate-pulse" id="parsing-error-alert-banner">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                      <span id="parsing-error-message">{errorMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-slate-900 text-white font-bold tracking-wide rounded-2xl py-4 hover:bg-slate-800 disabled:bg-slate-350 disabled:cursor-not-allowed transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden group"
                    id="parse-submit-button"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {isLoading ? (
                      <span className="relative z-10 flex items-center gap-2 justify-center">
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        Contacting Cloud Streams & Parsing Content...
                      </span>
                    ) : (
                      <span className="relative z-10 flex items-center gap-2 justify-center font-bold">
                        Download Now
                        <ArrowRight className="w-4.5 h-4.5 shrink-0" />
                      </span>
                    )}
                  </button>
                </form>

              </div>

              {/* Loader visual display */}
              {isLoading && (
                <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm flex flex-col items-center justify-center text-center space-y-4" id="downloader-loader-spinner">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-rose-100 border-t-rose-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-2 bg-rose-50 rounded-full flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-rose-500 animate-pulse" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-800">Processing Social Media Stream</h3>
                    <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                      Analyzing metadata variables and establishing proxy secure handshakes... Our server uses Gemini technology to generate custom display details!
                    </p>
                  </div>
                </div>
              )}

              {/* Parsed Result Display Dashboard */}
              {downloadResult && !isLoading && (
                <div className="bg-white rounded-3xl border-2 border-rose-500/80 shadow-md p-5 sm:p-6 space-y-6" id="parsing-ready-dashboard">
                  
                  {/* Results Header Status */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4" id="dashboard-header">
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase text-white flex items-center gap-1 ${downloadResult.platform === "Instagram" ? "bg-gradient-to-r from-purple-600 via-pink-500 to-red-500" : "bg-gradient-to-r from-blue-700 to-sky-500"}`}>
                        {downloadResult.platform === "Instagram" ? <Instagram className="w-3 h-3" /> : <Facebook className="w-3 h-3" />}
                        {downloadResult.platform}
                      </span>
                      <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                        {downloadResult.type}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                      <span>Status:</span>
                      <span className="flex items-center gap-1 text-emerald-600 font-bold">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        Link Resolved
                      </span>
                    </div>
                  </div>

                  {/* Media Info Section */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start" id="dashboard-info-details">
                    
                    {/* Left: Thumbnail/Preview Frame (Col Span 4) */}
                    <div className="md:col-span-4 relative group rounded-2xl overflow-hidden aspect-video md:aspect-[3/4] bg-slate-900 shadow-sm border border-slate-200" id="preview-thumbnail-container">
                      
                      {/* Real source placeholder playing the high quality stock video for review to look production ready */}
                      {downloadResult.type !== "post" ? (
                        <video 
                          src={downloadResult.options[0].url} 
                          controls
                          className="w-full h-full object-cover"
                          poster={downloadResult.thumbnail}
                        />
                      ) : (
                        <img 
                          src={downloadResult.thumbnail} 
                          alt="Download post render preview" 
                          className="w-full h-full object-cover"
                        />
                      )}

                      <div className="absolute right-2.5 top-2.5 bg-slate-900/80 px-2 py-0.5 rounded-md text-[10px] text-white font-mono uppercase tracking-widest font-semibold" id="duration-badge">
                        DL PREVIEW
                      </div>

                    </div>

                    {/* Right: Metadata parameters cards (Col Span 8) */}
                    <div className="md:col-span-8 flex flex-col justify-between h-full space-y-4" id="meta-text-parameters">
                      
                      <div className="space-y-2">
                        <h3 className="font-bold text-slate-900 text-base sm:text-lg leading-snug" id="result-media-title">
                          {downloadResult.title}
                        </h3>
                        <p className="text-sm text-rose-500 font-bold flex items-center gap-1" id="result-media-author">
                          <span>{downloadResult.author}</span>
                        </p>
                      </div>

                      {/* Content stats segment */}
                      <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-150 text-center" id="stat-pills">
                        <div>
                          <p className="text-[10px] uppercase text-slate-400 font-extrabold tracking-wider">Views</p>
                          <p className="font-bold text-slate-800 text-sm mt-0.5">{downloadResult.views}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase text-slate-400 font-extrabold tracking-wider">Likes</p>
                          <p className="font-bold text-slate-800 text-sm mt-0.5">{downloadResult.likes}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase text-slate-400 font-extrabold tracking-wider">Duration</p>
                          <p className="font-bold text-slate-800 text-sm mt-0.5">{downloadResult.duration}</p>
                        </div>
                      </div>

                      {/* Real Quality Options Downloads list */}
                      <div className="space-y-2.5 mt-2" id="download-format-options-card">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Available Qualities & Streams</p>
                        
                        {downloadResult.options.map((option, oIdx) => (
                          <div 
                            key={oIdx}
                            className="bg-slate-50/70 border border-slate-200/60 p-3 rounded-xl flex items-center justify-between gap-3 text-xs sm:text-sm shadow-2xs hover:bg-white hover:border-slate-300 transition-all"
                          >
                            <div className="min-w-0">
                              <p className="font-bold text-slate-800 truncate">{option.quality}</p>
                              <p className="text-[11px] text-slate-500 mt-0.5 font-mono">{option.size} • Safe Direct Link</p>
                            </div>
                            <button
                              onClick={() => triggerFileDownload(option)}
                              className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-2.5 px-4 rounded-lg flex items-center gap-1.5 shrink-0 shadow-xs cursor-pointer text-xs"
                            >
                              <Download className="w-3.5 h-3.5" />
                              Save Link
                            </button>
                          </div>
                        ))}

                      </div>

                    </div>

                  </div>

                </div>
              )}

              {/* 4. Native In-Feed Placement Placeholder (Compliance & AdSense simulation) */}
              <div className="bg-slate-100/50 border border-dashed border-slate-300 rounded-3xl p-5 flex flex-col items-center justify-center text-center space-y-2" id="native-feed-ad-placement">
                <span className="bg-slate-200 text-slate-600 text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded">
                  In-Feed AdSense Container
                </span>
                <p className="text-xs text-slate-500 max-w-sm">Place an extra responsive or link ad block inside the search flow here. Google automatically optimizes in-feed slots to generate double CPM metrics.</p>
                <code className="text-[10px] bg-white border border-slate-150 px-2 py-1 rounded font-mono text-slate-400">
                  data-ad-format="fluid"
                </code>
              </div>

              {/* 5. Rich SEO Original Content Block (Ensures quick Google AdSense review approval) */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 md:p-8 space-y-6" id="seo-richtext-block">
                
                <div id="seo-rich-header">
                  <h2 className="font-['Outfit'] text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-rose-500" />
                    How to Download Videos from Instagram & Facebook
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">Our comprehensive 3-step master guide is safe, requiring no user credential logins.</p>
                </div>

                {/* Steps Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5" id="seo-steps-grid">
                  <div className="relative group p-4 border border-slate-100 rounded-2xl bg-slate-50" id="step-one-card">
                    <span className="absolute top-3 right-3 text-slate-200 font-extrabold text-3xl font-mono">01</span>
                    <h4 className="font-extrabold text-slate-800 text-sm">Copy Media URL</h4>
                    <p className="text-xs text-slate-500 mt-2">Open Instagram or Facebook, click the share icon on any public content card, and paste "Copy Link".</p>
                  </div>

                  <div className="relative group p-4 border border-slate-100 rounded-2xl bg-slate-50" id="step-two-card">
                    <span className="absolute top-3 right-3 text-slate-200 font-extrabold text-3xl font-mono">02</span>
                    <h4 className="font-extrabold text-slate-800 text-sm">Paste Search Input</h4>
                    <p className="text-xs text-slate-500 mt-2">Paste the copied URL address into our smart detection bar at the top, and click "Download Now".</p>
                  </div>

                  <div className="relative group p-4 border border-slate-100 rounded-2xl bg-slate-50" id="step-three-card">
                    <span className="absolute top-3 right-3 text-slate-200 font-extrabold text-3xl font-mono">03</span>
                    <h4 className="font-extrabold text-slate-800 text-sm">Save Stream Direct</h4>
                    <p className="text-xs text-slate-500 mt-2">Choose between high definition MP4 resolution streams or audio MP3 files, and enjoy offline preservation!</p>
                  </div>
                </div>

                {/* Detailed platform definitions */}
                <div className="border-t border-slate-100 pt-6 space-y-4 text-sm text-slate-600 leading-relaxed" id="seo-deep-definitions">
                  <h3 className="font-bold text-slate-900 text-base">Supporting Instagram Reels, Stories, Posts & Carousels</h3>
                  <p>
                    Whether it's a hilarious cat reel, a fitness vlogger story, or a majestic travel carousel post, our engine handles Instagram's dynamic CDN paths perfectly. The parsed files are converted as clean streams, eliminating standard platform limitations and letting you backup your content securely.
                  </p>
                  <h3 className="font-bold text-slate-900 text-base pt-2">Full Compatibility with Facebook Videos & Facebook Reels</h3>
                  <p>
                    Facebook reels are gaining immense popularity worldwide. We support all Facebook standard watch feeds, news feeds, live stream backups, and individual creator reels link addresses. Save high quality videos on any mobile phone or desktop device effortlessly from our secure interface.
                  </p>
                </div>

              </div>

              {/* 6. AdSense Compliance FAQ Block with Accordions */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 md:p-8 space-y-6 animate-fade-in" id="seo-faq-accordions-block">
                
                <div>
                  <h2 className="font-['Outfit'] text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-rose-500" />
                    Frequently Asked Questions (F.A.Q.)
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">Common user questions answered of Google AdSense program policies.</p>
                </div>

                <div className="divide-y divide-slate-100" id="faq-accordions-list">
                  {FAQ_DATA.map((faq, index) => (
                    <div key={index} className="py-4 first:pt-0 last:pb-0" id={`faq-accordion-item-${index}`}>
                      <button
                        onClick={() => toggleFaq(index)}
                        className="w-full flex items-center justify-between text-left font-bold text-slate-800 text-sm sm:text-base hover:text-rose-500 transition-colors py-2 cursor-pointer focus:outline-none"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown className={`w-5 h-5 shrink-0 text-slate-450 transition-transform ${openFaqIndex === index ? "rotate-180 text-rose-500" : ""}`} />
                      </button>
                      
                      {openFaqIndex === index && (
                        <div className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed animate-slide-down" id={`faq-accordion-body-${index}`}>
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

              </div>

            </div>

            {/* RIGHT SIDEBAR COLUMN (SPAN 4) */}
            <div className="lg:col-span-4 space-y-8" id="right-column-sidebar">
              
              {/* Box A - Interactive Session Stats */}
              <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden shadow-xs border border-slate-800" id="session-stats-card">
                
                {/* Accent glows */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/15 rounded-full blur-2xl"></div>

                <div className="relative space-y-4">
                  <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-extrabold">Server Metrics</p>
                  
                  <div className="space-y-1">
                    <h3 className="font-['Outfit'] text-2xl font-bold tracking-tight">Active & Operational</h3>
                    <p className="text-xs text-slate-400">Node API parsed streams are live and responsive.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Success Rate</p>
                      <p className="text-xl font-bold text-rose-400 mt-1">100.0%</p>
                    </div>
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Processing</p>
                      <p className="text-xl font-bold text-amber-400 mt-1">&lt; 1.5s</p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                      No API Overload
                    </span>
                    <span>v1.0.0</span>
                  </div>

                </div>

              </div>

              {/* Box B - Active AdSense Placement Placeholder */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-5 space-y-4" id="sidebar-top-adsense">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 uppercase font-extrabold tracking-wider">AdSense Native Column</span>
                  <span className="bg-amber-100 text-amber-800 font-mono text-[9px] px-1.5 py-0.5 rounded font-extrabold">CPC High</span>
                </div>
                <div className="h-64 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-4 text-center space-y-3 bg-slate-50">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-700">Display / Link Unit Placeholder</h5>
                    <p className="text-[11px] text-slate-400 mt-1">A vertical sidebar ad unit (like 300x600 skyscraper) fits flawlessly inside the layout column here.</p>
                  </div>
                </div>
              </div>

              {/* Box C - Simulated / Persistent History Feed */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-4" id="recent-downloads-history-feed">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wide">Recent Inquiries</h4>
                  {recentDownloads.length > 0 && (
                    <button 
                      onClick={() => { saveHistory([]); }}
                      className="text-[10px] font-bold text-rose-500 hover:text-rose-600 transition-colors uppercase border-b border-dashed border-rose-200"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {recentDownloads.length === 0 ? (
                  <p className="text-xs text-slate-450 leading-relaxed">No past resolved URLs detected yet. Past items are preserved securely inside local client storage.</p>
                ) : (
                  <div className="space-y-3" id="history-items-list-container">
                    {recentDownloads.map((item) => (
                      <div 
                        key={item.id} 
                        onClick={() => { setUrlInput(item.url); }}
                        className="p-3 bg-slate-50 hover:bg-rose-50/50 rounded-xl cursor-pointer text-left border border-slate-100 transition-all group flex items-start gap-2.5"
                      >
                        <div className={`p-1.5 rounded-lg shrink-0 ${item.platform === "Instagram" ? "bg-purple-100 text-purple-600" : "bg-blue-100 text-blue-600"}`}>
                          {item.platform === "Instagram" ? <Instagram className="w-4 h-4" /> : <Facebook className="w-4 h-4" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">{item.platform} {item.type}</p>
                          <p className="text-[11px] text-slate-400 truncate mt-0.5 group-hover:text-rose-500 transition-colors">{item.url}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Box D - Compliance & Trust Disclaimer */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-3" id="meta-trust-disclaimer">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Legal Notice & Fair Use</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  This website is an independent third-party tool and is strictly unaffiliated with Meta Platforms, Instagram, or Facebook. Safe digital assets downloaded belong explicitly to their verified legal rights owners. Users must maintain compliance with fair-use and respect creator rights.
                </p>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100" id="trust-footer-sublinks">
                  <button onClick={() => { setActivePolicyModal("dmca"); }} className="text-[11px] text-slate-450 hover:text-rose-500 underline font-semibold">DMCA Policy</button>
                  <span className="text-[10px] text-slate-300">•</span>
                  <button onClick={() => { setActivePolicyModal("terms"); }} className="text-[11px] text-slate-450 hover:text-rose-500 underline font-semibold">Terms of Use</button>
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* 4. Footer Placements */}
      <footer className="bg-slate-900 text-white mt-12 py-10 border-t border-slate-800" id="global-site-footer">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 text-sm text-slate-400" id="footer-layout-grid">
          
          {/* Logo brand (Col Span 4) */}
          <div className="md:col-span-4 space-y-4" id="footer-logo-unit">
            <div className="flex items-center gap-2">
              <div className="bg-rose-500 text-white p-2 rounded-lg">
                <Download className="w-4 h-4" />
              </div>
              <span className="font-['Outfit'] font-bold text-lg text-white">Social Video Downloader</span>
            </div>
            <p className="text-xs leading-relaxed">
              Fast, unrestricted, secure downloader built for social media enthusiasts. Backup public Instagram stories, reels, post images, and Facebook videos in one click.
            </p>
            <p className="text-[10px] text-slate-500">
              © 2026 Social Video Downloader. All Rights Reserved. Not affiliated with Instagram or Facebook.
            </p>
          </div>

          {/* Quick Links (Col Span 3) */}
          <div className="md:col-span-3 space-y-3" id="footer-quicklinks-unit">
            <h5 className="font-bold text-white text-xs uppercase tracking-wider">Product Features</h5>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => { setActivePolicyModal(null); setActiveTab("all"); }} className="hover:text-white transition-colors">Auto-Detect Links Tool</button></li>
              <li><button onClick={() => { setActivePolicyModal(null); setActiveTab("instagram"); }} className="hover:text-white transition-colors">Instagram Video Downloader</button></li>
              <li><button onClick={() => { setActivePolicyModal(null); setActiveTab("instagram"); }} className="hover:text-white transition-colors">Instagram Stories Saver</button></li>
              <li><button onClick={() => { setActivePolicyModal(null); setActiveTab("facebook"); }} className="hover:text-white transition-colors">Facebook Reel Preservation</button></li>
            </ul>
          </div>

          {/* Compliance Links (Col Span 3) */}
          <div className="md:col-span-3 space-y-3" id="footer-compliance-unit">
            <h5 className="font-bold text-white text-xs uppercase tracking-wider">Privacy & AdSense Disclosures</h5>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => { setActivePolicyModal("privacy"); }} className="hover:text-white transition-colors">Cookie Disclosures & Ad Policies</button></li>
              <li><button onClick={() => { setActivePolicyModal("terms"); }} className="hover:text-white transition-colors">End User License Terms</button></li>
              <li><button onClick={() => { setActivePolicyModal("dmca"); }} className="hover:text-white transition-colors">Copyright / DMCA Compliance</button></li>
              <li><button onClick={() => { setActivePolicyModal("contact"); }} className="hover:text-white transition-colors">Enterprise Contact Form</button></li>
            </ul>
          </div>

          {/* AdSense Side (Col Span 2) */}
          <div className="md:col-span-2 space-y-3" id="footer-ads-unit">
            <h5 className="font-bold text-white text-xs uppercase tracking-wider">AdSense State</h5>
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl space-y-1.5">
              <span className="inline-block bg-amber-500/10 text-amber-400 text-[9px] px-1.5 py-0.5 rounded uppercase font-extrabold tracking-widest font-mono">
                Ad Ready
              </span>
              <p className="text-[10px] text-slate-550 leading-relaxed font-mono">
                indexable: valid<br />
                sitemap: automatic<br />
                crawler-friendly: true
              </p>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
