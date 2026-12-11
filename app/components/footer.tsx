import { useState } from "react";
import { Link } from "react-router";
import FooterNavIconLink from "./footer-nav-icon";
import { MdOutlineMail, MdOutlineLocationOn, MdOutlinePhone, MdOutlineShare } from "react-icons/md";
import { FaInstagram, FaTiktok } from "react-icons/fa6";
import { shareOrCopy } from "~/utils/share";

const CONTACT_EMAIL = "Deecaresfoundation2026@gmail.com";
const CONTACT_PHONE = "+2347076160818";
const INSTAGRAM_URL = "https://www.instagram.com/deecares_foundation/";
const TIKTOK_URL = "https://www.tiktok.com/@deecares.foundati";

const DeeCaresFooter = () => {
    const [shareStatus, setShareStatus] = useState<"idle" | "copied" | "failed">("idle");

    const shareWebsite = async () => {
        const result = await shareOrCopy({
            title: "DeeCares Foundation",
            text: "DeeCares Foundation provides care and support for elderly Nigerians.",
            url: window.location.origin,
        });
        if (result === "shared") return;
        setShareStatus(result);
        setTimeout(() => setShareStatus("idle"), 2500);
    };

    return (
        <>
            <footer className="footer py-24">
                <div className="flex flex-col md:flex-row justify-between items-start max-w-300 mx-auto px-4 w-full gap-12">
                    {/* The Company details */}
                    <div className="max-w-xs space-y-6">
                        <h2 className="text-headline-md font-display font-bold text-primary-foreground">DeeCares Foundation</h2>
                        <p className="opacity-80">A registered non-profit organization dedicated to enhancing the quality of life for Nigeria's senior citizens through compassion, care, and community.</p>
                        <div className="flex gap-4">
                            <FooterNavIconLink linkAddress={INSTAGRAM_URL} label="DeeCares Foundation on Instagram" linkIcon={<FaInstagram size={22} aria-hidden="true" />} />
                            <FooterNavIconLink linkAddress={TIKTOK_URL} label="DeeCares Foundation on TikTok" linkIcon={<FaTiktok size={20} aria-hidden="true" />} />
                            <FooterNavIconLink linkAddress={`mailto:${CONTACT_EMAIL}`} label="Email DeeCares Foundation" linkIcon={<MdOutlineMail size={24} aria-hidden="true" />} />
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={shareWebsite}
                                    aria-label="Share the DeeCares Foundation website"
                                    className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-all"
                                >
                                    <MdOutlineShare size={24} aria-hidden="true" />
                                </button>
                                {shareStatus !== "idle" && (
                                    <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-surface px-3 py-1 text-label-sm text-primary shadow-md">
                                        {shareStatus === "copied" ? "Link copied" : "Couldn't copy link"}
                                    </span>
                                )}
                                <span className="sr-only" aria-live="polite">{shareStatus === "copied" ? "Website link copied to clipboard" : ""}</span>
                            </div>
                        </div>
                    </div>

                    {/* The Website shortcut links */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-12 grow">
                        {/* Quick Links */}
                        <div>
                            <h3 className="footer-link-header"> Quick Links </h3>
                            <ul className="footer-link-list">
                                <li><Link to="/about-us" className="footer-link-item">Our Story</Link></li>
                                <li><Link to="/impact#stories" className="footer-link-item">Impact Stories</Link></li>
                                <li><Link to="/volunteer" className="footer-link-item">Get Involved</Link></li>
                                <li><Link to="/donate" className="footer-link-item">Donate</Link></li>
                            </ul>
                        </div>
                        {/* Resources */}
                        <div>
                            <h3 className="footer-link-header"> Resources </h3>
                            <ul className="footer-link-list">
                                <li><Link to="/resources" className="footer-link-item">Annual Reports</Link></li>
                                <li><Link to="/resources" className="footer-link-item">Outreach Reports</Link></li>
                                <li><Link to="/privacy" className="footer-link-item">Privacy Policy</Link></li>
                                <li><Link to="/volunteer" className="footer-link-item">Careers</Link></li>
                            </ul>
                        </div>
                        {/* Contact details */}
                        <div>
                            <h3 className="footer-link-header"> Contact </h3>
                            <ul className="footer-link-list">
                                <li className="flex items-start gap-2">
                                    <MdOutlineLocationOn size={20}/>
                                    Ibadan, Oyo State, Nigeria
                                </li>
                                <li>
                                    <a href={`tel:${CONTACT_PHONE}`} className="footer-link-item flex items-start gap-2">
                                        <MdOutlinePhone size={20} aria-hidden="true" />
                                        {CONTACT_PHONE}
                                    </a>
                                </li>
                                <li>
                                    <a href={`mailto:${CONTACT_EMAIL}`} className="footer-link-item flex items-start gap-2 break-all">
                                        <MdOutlineMail size={20} aria-hidden="true" className="shrink-0" />
                                        {CONTACT_EMAIL}
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="max-w-300 mx-auto px-4 mt-20 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 opacity-60 text-label-sm">
                    <p className="text-center md:text-left">© 2026 DeeCares Foundation — Caring for the Elderly, Building Stronger Communities.</p>
                    <div className="flex gap-6">
                        <Link className="hover:underline" to="/privacy">Privacy Policy</Link>
                        <Link className="hover:underline" to="/terms">Terms of Service</Link>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default DeeCaresFooter;