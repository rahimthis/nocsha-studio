// "use client";

// import { motion } from "framer-motion";
// import Image from "next/image";
// import Link from "next/link";

// const stats = [
//   { value: "3–5x", label: "More Bookings" },
//   { value: "1–3 wks", label: "Delivery Time" },
//   { value: "100%", label: "Mobile First" },
// ];

// export default function Hero() {
//   return (
//     <section
//       id="home"
//       className="relative min-h-screen flex items-center bg-white overflow-hidden"
//     >
//       {/* Subtle dot grid background */}
//       <div
//         className="absolute inset-0 opacity-[0.04]"
//         style={{
//           backgroundImage: "radial-gradient(circle, #131929 1px, transparent 1px)",
//           backgroundSize: "32px 32px",
//         }}
//       />

//       {/* Yellow accent blob — top right */}
//       <div className="absolute top-0 right-0 w-[480px] h-[480px] bg-[#F5C200] opacity-[0.07] rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/4" />

//       <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full relative z-10">
//         <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center min-h-screen py-32 lg:py-0">

//           {/* ── LEFT — Copy ── */}
//           <div>
//             {/* Badge */}
//             <motion.div
//               initial={{ opacity: 0, y: 12 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//               className="inline-flex items-center gap-2 bg-[#F5C200]/12 border border-[#F5C200]/30 px-4 py-2 rounded-full mb-7"
//             >
//               <span className="w-2 h-2 rounded-full bg-[#F5C200] animate-pulse" />
//               <span className="text-[13px] font-semibold text-[#131929] tracking-wide">
//                 Web Agency for Clinics & Fitness
//               </span>
//             </motion.div>

//             {/* Headline */}
//             <motion.h1
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.15, duration: 0.6 }}
//               className="text-[40px] md:text-[54px] lg:text-[60px] font-bold leading-[1.1] text-[#131929] mb-6"
//             >
//               Websites &{" "}
//               <span className="relative inline-block">
//                 <span className="text-[#F5C200]">Booking Systems</span>
//                 <svg
//                   className="absolute -bottom-2 left-0 w-full"
//                   viewBox="0 0 300 8"
//                   fill="none"
//                 >
//                   <path
//                     d="M1 5.5 Q75 1 150 5.5 Q225 10 299 5.5"
//                     stroke="#F5C200"
//                     strokeWidth="2.5"
//                     strokeLinecap="round"
//                     opacity="0.45"
//                   />
//                 </svg>
//               </span>
//               <br />
//               for Clinics & Fitness
//             </motion.h1>

//             {/* Sub */}
//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.25, duration: 0.6 }}
//               className="text-[17px] text-[#131929]/55 leading-relaxed mb-10 max-w-[460px]"
//             >
//               I help clinics and fitness brands get more bookings through modern
//               websites, redesigns, and online booking systems — built for
//               European clients.
//             </motion.p>

//             {/* CTAs */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.35, duration: 0.6 }}
//               className="flex flex-col sm:flex-row gap-4 mb-14"
//             >
//               <Link
//                 href="#contact"
//                 className="group relative inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#131929] text-white text-[15px] font-bold overflow-hidden transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
//               >
//                 <span className="absolute inset-0 bg-[#F5C200] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
//                 <span className="relative z-10 transition-colors duration-300 group-hover:text-[#131929]">
//                   Get Free Website Audit
//                 </span>
//                 <svg
//                   className="relative z-10 w-4 h-4 transition-colors duration-300 group-hover:text-[#131929]"
//                   fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
//                 >
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                 </svg>
//               </Link>

//               <Link
//                 href="#portfolio"
//                 className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-[#131929]/15 text-[#131929] text-[15px] font-semibold hover:border-[#131929]/30 hover:bg-[#131929]/04 transition-all duration-200"
//               >
//                 View Projects
//                 <svg
//                   className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
//                   fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
//                 >
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                 </svg>
//               </Link>
//             </motion.div>

//             {/* Stats */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.5 }}
//               className="flex items-center gap-8 border-t border-[#131929]/08 pt-8"
//             >
//               {stats.map((s, i) => (
//                 <div key={i} className="flex flex-col">
//                   <span className="text-[26px] font-bold text-[#131929] leading-none">
//                     {s.value}
//                   </span>
//                   <span className="text-[12px] text-[#131929]/40 mt-1 font-medium">
//                     {s.label}
//                   </span>
//                 </div>
//               ))}
//             </motion.div>
//           </div>

//           {/* ── RIGHT — Simple Image ── */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.2, duration: 0.7 }}
//             className="relative"
//           >
//             {/* Main image */}
//             <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_80px_rgba(19,25,41,0.12)]">
//               <Image
//                 src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=85&fit=crop"
//                 alt="Modern clinic website"
//                 width={900}
//                 height={640}
//                 className="w-full h-auto object-cover"
//                 unoptimized
//                 priority
//               />
//               {/* Subtle bottom fade */}
//               <div className="absolute inset-0 bg-gradient-to-t from-[#131929]/30 via-transparent to-transparent" />
//             </div>

//             {/* Floating booking card */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.75 }}
//               className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-[0_16px_48px_rgba(19,25,41,0.14)] p-4 w-[220px]"
//             >
//               <div className="flex items-center justify-between mb-3">
//                 <span className="text-[11px] font-bold text-[#131929] uppercase tracking-wider">
//                   Book Appointment
//                 </span>
//                 <span className="bg-green-100 text-green-700 text-[10px] font-semibold px-2 py-0.5 rounded-full">
//                   Live
//                 </span>
//               </div>
//               <div className="grid grid-cols-3 gap-1.5 mb-3">
//                 {["9:00", "11:30", "2:00"].map((t) => (
//                   <div
//                     key={t}
//                     className="bg-[#131929]/05 rounded-lg py-2 text-center text-[11px] font-semibold text-[#131929]"
//                   >
//                     {t}
//                   </div>
//                 ))}
//               </div>
//               <div className="bg-[#F5C200] rounded-xl py-2.5 text-center text-[12px] font-bold text-[#131929]">
//                 Confirm Booking →
//               </div>
//             </motion.div>

//             {/* Floating stat badge */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.85 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.9 }}
//               className="absolute -top-5 -right-4 bg-[#F5C200] rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(245,194,0,0.35)]"
//             >
//               <div className="text-[24px] font-black text-[#131929] leading-none">+38%</div>
//               <div className="text-[10px] font-semibold text-[#131929]/65 mt-0.5">
//                 Avg. Bookings
//               </div>
//             </motion.div>

//           </motion.div>
//         </div>
//       </div>

//       {/* Scroll indicator */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1.4 }}
//         className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
//       >
//         <span className="text-[11px] text-[#131929]/30 font-medium tracking-widest uppercase">
//           Scroll
//         </span>
//         <motion.div
//           animate={{ y: [0, 8, 0] }}
//           transition={{ duration: 1.5, repeat: Infinity }}
//           className="w-5 h-8 border border-[#131929]/20 rounded-full flex items-start justify-center pt-1.5"
//         >
//           <div className="w-1 h-2 bg-[#F5C200] rounded-full" />
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// }

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";
import { trustLogos } from "../ui/BrandLogs";
import LogoMarquee from "../ui/LogoMarquee";


export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex flex-col items-center justify-center bg-white overflow-hidden "
        >
            {/* Soft color blobs — exactly like reference */}
            <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[#F5C200] opacity-[0.10] blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[100px] left-[10%] w-[300px] h-[300px] rounded-full bg-[#F5C200] opacity-20 blur-[100px] pointer-events-none" />
            <div className="absolute top-[20%] right-[5%] w-[250px] h-[250px] rounded-full bg-[#131929] opacity-[0.04] blur-[80px] pointer-events-none" />

            {/* ── Main content ── */}
            <div className="relative z-10 flex flex-col items-center text-center max-w-7xl mx-auto px-3 lg:px-4 pt-20">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="inline-flex items-center gap-2 bg-[#F5C200]/12 border border-[#F5C200]/30 px-4 py-1.5 rounded-full mb-8"
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] animate-pulse" />
                    <span className="text-[13px] font-semibold text-[#131929]">
                        Web Agency for Clinics & Fitness
                    </span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    className="text-[48px] md:text-[64px] lg:text-[72px] font-bold text-[#131929] leading-[1.08] tracking-[-0.02em] mb-6"
                >
                    Websites that help
                    clinics &  fitness
                    businesses get more{" "}
                    <span className="relative inline-block">
                        <span className="text-[#F5C200]">bookings</span>
                        {/* underline */}
                        <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 240 6" fill="none">
                            <path d="M1 4 Q60 1 120 4 Q180 7 239 4" stroke="#F5C200" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
                        </svg>
                    </span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="text-[17px] md:text-[19px] text-[#131929]/50 leading-relaxed mb-10 max-w-3xl"
                >
                    I help clinics and fitness brands get more bookings through modern
                    websites, redesigns, and online booking systems.
                </motion.p>

                {/* CTA Row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="flex flex-col sm:flex-row items-center gap-4 mb-10"
                >
                    <Button href="#contact" label="Get Free Website Audit" variant="primary" />

                    {/* Secondary CTA */}

                    {/* <Button href="#portfolio" label="View Projects" variant="secondary" /> */}
                    <Button href="#portfolio" label="View Projects" variant="outline" />


                </motion.div>

                {/* Social proof row */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.45 }}
                    className="flex items-center gap-3"
                >
                    {/* Avatar stack */}
                    <div className="flex -space-x-2.5">
                        {[
                            "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=48&h=48&fit=crop&crop=face",
                            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=48&h=48&fit=crop&crop=face",
                            "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=48&h=48&fit=crop&crop=face",
                            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop&crop=face",
                        ].map((src, i) => (
                            <Image
                                key={i}
                                src={src}
                                alt="Client"
                                width={32}
                                height={32}
                                unoptimized
                                className="w-8 h-8 rounded-full border-2 border-white object-cover"
                            />
                        ))}
                    </div>
                    {/* Stars + text */}
                    <div className="flex flex-col items-start">
                        <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-5 h-5 fill-[#F5C200]" viewBox="0 0 24 24">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                            ))}
                        </div>
                        <span className="text-[12px] text-[#131929]/45 font-medium">
                            Trusted by 100+ clinics & fitness brands
                        </span>
                    </div>
                </motion.div>
            </div>

            {/* ── Logo strip (like reference) ── */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="relative z-10 max-w-7xl mx-auto mt-20"
            >
                <LogoMarquee />
            </motion.div>

            {/* Scroll indicator */}
            {/* <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <motion.div
                    animate={{ y: [0, 7, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-5 h-8 border border-[#131929]/15 rounded-full flex items-start justify-center pt-1.5"
                >
                    <div className="w-1 h-2 bg-[#131929]/25 rounded-full" />
                </motion.div>
            </motion.div> */}
        </section>
    );
}