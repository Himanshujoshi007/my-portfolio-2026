"use client";
import React, { useEffect, useState } from 'react';

// --- TESTIMONIAL DATA ---
const testimonials = [
  { id: 1, text: "Himanshu transformed my academic resume into a corporate masterpiece. Landed an SDE role before my OPT even started!", name: "Rahul D.", role: "Software Engineer, USA", tag: "STEM OPT" },
  { id: 2, text: "The proxy training sessions were a game-changer. I cleared my 5-round technical interview at a FAANG company.", name: "Ankit M.", role: "Cloud Architect, USA", tag: "H1B" },
  { id: 3, text: "I was struggling to get callbacks on my basic resume. The Foundation package got me 3 interviews in a week.", name: "Dev P.", role: "Business Analyst, Canada", tag: "OPT" },
  { id: 4, text: "Profile marketing works! Recruiters started reaching out to ME instead of the other way around. Worth every penny.", name: "Vikram T.", role: "DevOps Engineer, Canada", tag: "H1B" },
  { id: 5, text: "Navigating the H1B transfer was stressful, but the 50-page project documentation Himanshu built gave my new employer total confidence.", name: "Priya S.", role: "Data Scientist, USA", tag: "H1B" },
  { id: 6, text: "The background check guidance saved my offer. Himanshu knows the complex US compliance market inside out.", name: "Sneha K.", role: "Product Manager, USA", tag: "STEM OPT" },
  { id: 7, text: "As a fresh grad, I didn't know how to present my projects. The complete portfolio blew the hiring managers away.", name: "Neha R.", role: "UX Designer, USA", tag: "OPT" },
  { id: 8, text: "Transitioning to a Director role was tough. The Executive VIP package positioned me perfectly for executive leadership.", name: "Michael B.", role: "IT Director, USA", tag: "Green Card" },
  { id: 9, text: "I've been in the US for 10 years and my resume was heavily outdated. Himanshu brought my entire profile into 2026.", name: "David L.", role: "Senior SDE, USA", tag: "Green Card" },
  { id: 10, text: "The assessment guide helped me crack the toughest take-home coding challenge I've ever faced in my 8-year career.", name: "James C.", role: "Full Stack Dev, USA", tag: "Green Card" },
  { id: 11, text: "Amazing service. The 1-on-1 understanding session really helped him capture my exact career trajectory accurately.", name: "Sarah W.", role: "Healthcare IT, USA", tag: "Green Card" },
  { id: 12, text: "Fast, professional, and deadly accurate for the highly competitive North American finance and fintech sectors.", name: "Emily R.", role: "Fintech Analyst, Canada", tag: "Permanent Resident" },
];

export default function Portfolio() {
  const [enrolled, setEnrolled] = useState(0);
  const [placed, setPlaced] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setEnrolled(658);
      setPlaced(465);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(slideInterval);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Get the selected services
    const selectedServices = Array.from(form.services.selectedOptions).map((opt: any) => opt.text).join(', ');
    formData.set('services', selectedServices);

    // --- CRITICAL FIX: Convert data to URL Encoded format for Google ---
    const formParams = new URLSearchParams();
    formData.forEach((value, key) => {
      formParams.append(key, value.toString());
    });

    try {
      // Your live URL
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbweeKKvRHQyslp6TZF-0MahKFcvq4PLVlxy7WrwRET4ad8OtbOy9Evezk8NBpz01KJjqQ/exec';
      
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: formParams, // Sending the formatted data
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        mode: 'no-cors',
      });
      
      setSubmitStatus('Success! Your inquiry has been sent to our secure database.');
      form.reset();
    } catch (error) {
      setSubmitStatus('Oops! Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBFB] text-neutral-800 font-sans selection:bg-rose-200 overflow-hidden relative scroll-smooth">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-rose-100/40 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-100/40 rounded-full blur-[120px]"></div>
      </div>

      <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl p-4 flex justify-between items-center backdrop-blur-2xl bg-white/60 border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-full z-50 transition-all duration-500 hover:bg-white/90 hover:shadow-[0_20px_50px_rgba(244,63,94,0.2)] group">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tighter text-neutral-800 pl-4 flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl shadow-lg shadow-rose-500/30 group-hover:rotate-12 transition-transform duration-500 flex items-center justify-center text-white text-lg">✦</div>
          Himanshu<span className="text-rose-500">.</span>
        </h1>
        <nav className="hidden lg:flex space-x-12 text-sm font-black tracking-widest uppercase text-neutral-500 pr-8">
          <a href="#about" className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-500 hover:scale-110 hover:-translate-y-1 transition-all duration-300">About</a>
          <a href="#expertise" className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-500 hover:scale-110 hover:-translate-y-1 transition-all duration-300">Expertise</a>
          <a href="#testimonials" className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-500 hover:scale-110 hover:-translate-y-1 transition-all duration-300">Success</a>
          <a href="#pricing" className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-500 hover:scale-110 hover:-translate-y-1 transition-all duration-300">Pricing</a>
          <a href="#inquiries" className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-500 hover:scale-110 hover:-translate-y-1 transition-all duration-300">Inquiries</a>
        </nav>
      </header>

      <main className="relative z-10">
        <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-40 pb-20 max-w-7xl mx-auto text-center perspective-1000 relative">
          <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 rounded-full bg-white/80 backdrop-blur-md border border-rose-100 text-rose-600 font-bold text-sm shadow-xl shadow-rose-100/50 hover:scale-105 transition-transform cursor-default">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
            5+ Years Experience • USA & Canada Markets
          </div>
          
          <h2 className="text-6xl md:text-[6rem] lg:text-[7.5rem] font-black tracking-tighter mb-8 leading-[0.95] text-neutral-900 drop-shadow-sm">
            Fast-Track Your <br />
            <span className="relative inline-block mt-4">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500">
                Tech Career.
              </span>
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-neutral-500 mb-14 max-w-3xl mx-auto font-medium leading-relaxed">
            I engineer ATS-optimized portfolios, provide elite proxy training, and market your profile to land high-paying roles in IT, Non-IT, Healthcare, and Finance sectors.
          </p>
        </section>

        <section className="py-12 relative z-20 -mt-20 mb-20 max-w-6xl mx-auto px-6">
          <div className="bg-neutral-900 rounded-[3rem] p-10 md:p-14 shadow-2xl shadow-neutral-900/30 flex flex-col md:flex-row justify-between items-center gap-10 border border-neutral-800 relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
             
             <div className="text-center w-full relative z-10">
                <div className="text-6xl font-black text-white mb-2 flex justify-center items-center gap-1">
                  <span style={{ transition: 'all 2s ease-out' }}>{enrolled}</span>
                  <span className="text-rose-500 animate-pulse">+</span>
                </div>
                <div className="text-neutral-400 font-bold tracking-widest uppercase text-sm">Enrolled Candidates</div>
                <div className="text-xs text-rose-400 mt-2 font-medium">...and counting live</div>
             </div>

             <div className="hidden md:block w-px h-24 bg-neutral-700 relative z-10"></div>

             <div className="text-center w-full relative z-10">
                <div className="text-6xl font-black text-white mb-2 flex justify-center items-center gap-1">
                  <span style={{ transition: 'all 2.5s ease-out' }}>{placed}</span>
                  <span className="text-pink-500 animate-pulse">+</span>
                </div>
                <div className="text-neutral-400 font-bold tracking-widest uppercase text-sm">Successfully Placed</div>
             </div>

             <div className="hidden md:block w-px h-24 bg-neutral-700 relative z-10"></div>

             <div className="text-center w-full relative z-10">
                <div className="text-6xl font-black text-white mb-2 flex justify-center items-center gap-1">
                  7-8<span className="text-purple-500 animate-pulse">+</span>
                </div>
                <div className="text-neutral-400 font-bold tracking-widest uppercase text-sm">Interviews / Month</div>
                <div className="text-xs text-purple-400 mt-2 font-medium">Per candidate average</div>
             </div>
          </div>
        </section>

        <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2 relative group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-tr from-rose-400 to-pink-600 rounded-[3rem] rotate-6 group-hover:rotate-12 transition-transform duration-500 z-0 opacity-40 blur-lg"></div>
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" alt="Workspace" className="relative z-10 rounded-[3rem] shadow-2xl group-hover:-translate-y-4 transition-transform duration-700 w-full h-[550px] object-cover grayscale group-hover:grayscale-0" />
              
              <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-3xl shadow-2xl z-20 max-w-xs border border-neutral-100 group-hover:scale-110 transition-transform duration-500 hidden md:block">
                <div className="flex text-yellow-400 text-xl mb-2">★★★★★</div>
                <p className="text-sm font-bold text-neutral-800">"Got placed in 3 weeks!"</p>
                <p className="text-xs text-neutral-500 mt-1">Over 200+ global testimonials from India to the USA.</p>
              </div>
            </div>
            
            <div className="w-full md:w-1/2">
              <h3 className="text-rose-500 font-black tracking-widest uppercase mb-4 text-sm bg-rose-100 inline-block px-4 py-1 rounded-full">The Strategist</h3>
              <h4 className="text-4xl md:text-6xl font-black mb-8 leading-tight">I engineer opportunities across all domains.</h4>
              <p className="text-xl text-neutral-500 mb-6 leading-relaxed">
                With over <strong className="text-neutral-900">5 years of deep industry experience</strong>, I possess specialized domain knowledge spanning across IT, Non-IT, Healthcare, and Finance sectors. 
              </p>
              <p className="text-xl text-neutral-500 mb-6 leading-relaxed">
                Whether you are a student in India looking to bridge the gap, or a professional already in the USA or Canada, my documentation and training are tailored to bypass algorithms and impress human recruiters.
              </p>
              <div className="mt-10 p-6 bg-rose-50 border border-rose-100 rounded-3xl">
                <h5 className="font-bold text-lg mb-2">🏆 Global Trust</h5>
                <p className="text-neutral-600 font-medium">Backed by <strong>200+ verifiable testimonials</strong> from a diverse mix of students placed in top North American firms.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="px-6 py-32 bg-white/40 backdrop-blur-3xl border-y border-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h3 className="text-rose-500 font-bold tracking-widest uppercase mb-4 text-sm bg-white border border-rose-100 inline-block px-6 py-2 rounded-full shadow-sm">Specialized Services</h3>
              <h4 className="text-5xl md:text-6xl font-black tracking-tight text-neutral-900 mt-6">Training & <span className="text-rose-500">Preparation.</span></h4>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-10 rounded-[3rem] bg-white border border-neutral-100 shadow-xl shadow-neutral-200/20 hover:-translate-y-3 hover:scale-[1.02] hover:shadow-2xl hover:shadow-rose-200/40 transition-all duration-500 flex flex-col justify-center group">
                <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                  <span className="text-3xl">🎙️</span>
                </div>
                <h4 className="text-2xl font-black mb-3">Interview Prep <br/><span className="text-lg font-medium text-rose-500">(Proxy Training)</span></h4>
                <p className="text-neutral-500 text-lg mb-6 leading-relaxed flex-grow">Rigorous, real-world interview simulations to ensure you perform flawlessly under pressure.</p>
                <div className="text-3xl font-black text-neutral-900">$80<span className="text-lg text-neutral-400 font-medium">/hr or per interview</span></div>
              </div>

              <div className="p-10 rounded-[3rem] bg-white border border-neutral-100 shadow-xl shadow-neutral-200/20 hover:-translate-y-3 hover:scale-[1.02] hover:shadow-2xl hover:shadow-pink-200/40 transition-all duration-500 flex flex-col justify-center group">
                <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                  <span className="text-3xl">📝</span>
                </div>
                <h4 className="text-2xl font-black mb-3">Assessment <br/>Guide</h4>
                <p className="text-neutral-500 text-lg mb-6 leading-relaxed flex-grow">Step-by-step guidance to crush take-home technical assignments and logic tests.</p>
                <div className="text-3xl font-black text-neutral-900">$30<span className="text-lg text-neutral-400 font-medium">/hr</span></div>
              </div>

              <div className="p-10 rounded-[3rem] bg-white border border-neutral-100 shadow-xl shadow-neutral-200/20 hover:-translate-y-3 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-200/40 transition-all duration-500 flex flex-col justify-center group">
                <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                  <span className="text-3xl">💻</span>
                </div>
                <h4 className="text-2xl font-black mb-3">Technical <br/>Training</h4>
                <p className="text-neutral-500 text-lg mb-6 leading-relaxed flex-grow">Deep-dive technical upskilling tailored to the exact requirements of your target USA/CA roles.</p>
                <div className="text-3xl font-black text-neutral-900">$300<span className="text-lg text-neutral-400 font-medium">/ 30 hours</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-32 px-6 bg-neutral-900 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[100px]"></div>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 relative z-10">
              <h3 className="text-rose-400 font-bold tracking-widest uppercase mb-4 text-sm">Global Success Stories</h3>
              <h4 className="text-5xl font-black tracking-tight">Trusted by 200+ <br/>Candidates Worldwide.</h4>
            </div>

            <div className="relative max-w-4xl mx-auto z-10">
              <div className="overflow-hidden bg-neutral-800/50 backdrop-blur-xl border border-neutral-700 rounded-[3rem] p-10 md:p-16 shadow-2xl relative min-h-[350px] flex items-center justify-center">
                <div className="absolute top-10 left-10 text-rose-500/20 text-8xl font-serif leading-none">"</div>
                {testimonials.map((testimonial, index) => (
                  <div 
                    key={testimonial.id}
                    className={`absolute transition-all duration-700 ease-in-out w-full px-10 md:px-16 flex flex-col items-center text-center ${
                      index === activeSlide ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20 pointer-events-none'
                    }`}
                  >
                    <p className="text-2xl md:text-3xl font-medium leading-relaxed mb-10 text-neutral-200">
                      "{testimonial.text}"
                    </p>
                    <div className="flex flex-col items-center">
                      <h5 className="text-xl font-bold">{testimonial.name}</h5>
                      <p className="text-neutral-400 mb-3">{testimonial.role}</p>
                      <span className="px-4 py-1.5 rounded-full bg-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-wider border border-rose-500/30">
                        {testimonial.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-3 mt-10">
                {testimonials.map((_, index) => (
                  <button 
                    key={index} 
                    onClick={() => setActiveSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${index === activeSlide ? 'bg-rose-500 scale-150' : 'bg-neutral-600 hover:bg-neutral-400'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="py-32 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h3 className="text-rose-500 font-bold tracking-widest uppercase mb-4 text-sm">Complete Packages</h3>
            <h4 className="text-5xl font-black tracking-tight text-neutral-900">Choose Your <span className="text-rose-500">Trajectory.</span></h4>
          </div>

          <div className="grid md:grid-cols-3 gap-10 items-stretch">
            <div className="p-10 rounded-[3rem] bg-white shadow-xl hover:-translate-y-4 transition-transform duration-500 border border-neutral-100 flex flex-col group cursor-pointer">
              <h5 className="text-2xl font-black mb-2">Foundation</h5>
              <div className="text-5xl font-black mb-8 text-neutral-900 mt-4 group-hover:text-rose-500 transition-colors">$50</div>
              <ul className="space-y-4 mb-10 text-neutral-600 font-medium flex-grow">
                <li className="flex gap-3 items-center"><span className="text-rose-500 text-xl">✓</span> 1 ATS Resume</li>
                <li className="flex gap-3 items-center"><span className="text-rose-500 text-xl">✓</span> 1 Understanding Session</li>
                <li className="flex gap-3 items-start"><span className="text-rose-500 text-xl mt-1">✓</span> <div>Unlimited Updates<br/><span className="text-sm text-neutral-400">Valid for 6 months</span></div></li>
              </ul>
              <a href="#inquiries" className="w-full py-4 rounded-2xl font-bold bg-rose-50 text-rose-600 text-center hover:bg-rose-500 hover:text-white transition-all">Select Package</a>
            </div>

            <div className="p-10 rounded-[3rem] bg-neutral-900 text-white shadow-2xl md:scale-110 hover:-translate-y-4 transition-transform duration-500 relative overflow-hidden flex flex-col group cursor-pointer border border-neutral-700">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-rose-500 to-pink-500 text-xs font-black px-6 py-2 rounded-bl-3xl shadow-lg">HIGH GROWTH</div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-rose-500/20 rounded-full blur-3xl group-hover:bg-rose-500/40 transition-colors duration-500"></div>
              <h5 className="text-2xl font-black mb-2 mt-6 relative z-10">Pro Marketing</h5>
              <div className="text-6xl font-black mb-8 text-white mt-4 relative z-10">$240</div>
              <ul className="space-y-4 mb-10 text-neutral-300 font-medium flex-grow relative z-10">
                <li className="flex gap-3 items-center"><span className="text-rose-400 text-xl">✓</span> Everything in Foundation</li>
                <li className="flex gap-3 items-center"><span className="text-rose-400 text-xl">✓</span> Active Profile Marketing Addon</li>
                <li className="flex gap-3 items-start"><span className="text-rose-400 text-xl mt-1">✓</span> <div>Unlimited Updates<br/><span className="text-sm text-neutral-500">Extended to 8 months</span></div></li>
              </ul>
              <a href="#inquiries" className="w-full py-5 rounded-2xl font-black bg-gradient-to-r from-rose-500 to-pink-600 text-center text-white hover:shadow-[0_10px_30px_rgba(244,63,94,0.4)] hover:scale-[1.02] transition-all relative z-10">Start Marketing</a>
            </div>

            <div className="p-10 rounded-[3rem] bg-white shadow-xl hover:-translate-y-4 transition-transform duration-500 border border-neutral-100 flex flex-col group cursor-pointer">
              <div className="absolute top-0 right-0 bg-neutral-900 text-white text-xs font-black px-6 py-2 rounded-bl-3xl rounded-tr-[3rem]">VIP</div>
              <h5 className="text-2xl font-black mb-2 mt-4">Executive</h5>
              <div className="text-5xl font-black mb-8 text-neutral-900 mt-4 group-hover:text-rose-500 transition-colors">$700</div>
              <ul className="space-y-4 mb-10 text-neutral-600 font-medium flex-grow">
                <li className="flex gap-3 items-center"><span className="text-rose-500 text-xl">✓</span> The Foundation Package</li>
                <li className="flex gap-3 items-center"><span className="text-rose-500 text-xl">✓</span> 1 Month Intensive Marketing</li>
                <li className="flex gap-3 items-start"><span className="text-rose-500 text-xl mt-1">✓</span> <div>Unlimited Updates<br/><span className="text-sm text-neutral-400">Valid for 1 Full Year</span></div></li>
              </ul>
              <a href="#inquiries" className="w-full py-4 rounded-2xl font-bold bg-rose-50 text-rose-600 text-center hover:bg-rose-500 hover:text-white transition-all">Select VIP</a>
            </div>
          </div>
        </section>

        <section id="inquiries" className="py-32 px-6">
          <div className="max-w-5xl mx-auto bg-white/70 backdrop-blur-2xl border border-white p-10 md:p-16 rounded-[3rem] shadow-[0_30px_80px_rgba(0,0,0,0.07)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-400 via-pink-500 to-purple-500"></div>
            
            <h3 className="text-4xl md:text-5xl font-black mb-4 text-neutral-900">Start Your Enrollment.</h3>
            <p className="text-neutral-500 mb-12 text-lg">Fill out all mandatory fields. Your data will be sent directly to our secure sheet.</p>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="font-bold text-sm text-neutral-800 uppercase tracking-wide pl-2">Full Name <span className="text-rose-500">*</span></label>
                  <input type="text" name="name" required placeholder="Enter your full name" className="w-full px-6 py-5 bg-white border border-neutral-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all shadow-sm" />
                </div>
                <div className="space-y-3">
                  <label className="font-bold text-sm text-neutral-800 uppercase tracking-wide pl-2">Email Address <span className="text-rose-500">*</span></label>
                  <input type="email" name="email" required placeholder="professional@email.com" className="w-full px-6 py-5 bg-white border border-neutral-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all shadow-sm" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="font-bold text-sm text-neutral-800 uppercase tracking-wide pl-2">Phone Number <span className="text-rose-500">*</span></label>
                  <div className="flex gap-3">
                    <select name="countryCode" required className="w-1/3 px-4 py-5 bg-white border border-neutral-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-500 font-medium">
                      <option value="+1">+1 (USA/CA)</option>
                      <option value="+91">+91 (IND)</option>
                    </select>
                    <input type="tel" name="phone" required placeholder="Phone number" className="w-2/3 px-6 py-5 bg-white border border-neutral-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all shadow-sm" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="font-bold text-sm text-neutral-800 uppercase tracking-wide pl-2">Current Location <span className="text-rose-500">*</span></label>
                  <input type="text" name="location" required placeholder="City, Country" className="w-full px-6 py-5 bg-white border border-neutral-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all shadow-sm" />
                </div>
              </div>

              <div className="space-y-3">
                <label className="font-bold text-sm text-neutral-800 uppercase tracking-wide pl-2">Select Services Required <span className="text-rose-500">*</span></label>
                <select name="services" required multiple size={4} className="w-full px-6 py-4 bg-white border border-neutral-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all shadow-sm text-neutral-700 custom-scrollbar">
                  <option value="pkg1" className="py-2 border-b border-neutral-50 hover:bg-rose-50">Foundation Package ($50)</option>
                  <option value="pkg2" className="py-2 border-b border-neutral-50 hover:bg-rose-50">Pro Marketing Package ($240)</option>
                  <option value="pkg3" className="py-2 border-b border-neutral-50 hover:bg-rose-50">VIP Executive Package ($700)</option>
                  <option value="prep" className="py-2 border-b border-neutral-50 hover:bg-rose-50">Interview Prep / Proxy ($80/hr)</option>
                  <option value="guide" className="py-2 border-b border-neutral-50 hover:bg-rose-50">Assessment Guide ($30/hr)</option>
                  <option value="tech" className="py-2 hover:bg-rose-50">Technical Training ($300)</option>
                </select>
                <p className="text-xs text-neutral-400 pl-2">Hold Ctrl (Windows) or Cmd (Mac) to select multiple.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="font-bold text-sm text-neutral-800 uppercase tracking-wide pl-2">Best Timezone <span className="text-rose-500">*</span></label>
                  <select name="timezone" required className="w-full px-6 py-5 bg-white border border-neutral-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all shadow-sm">
                    <option value="">Select Timezone...</option>
                    <option value="EST">EST (Eastern Standard Time)</option>
                    <option value="PST">PST (Pacific Standard Time)</option>
                    <option value="CST">CST (Central Standard Time)</option>
                    <option value="IST">IST (Indian Standard Time)</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="font-bold text-sm text-neutral-800 uppercase tracking-wide pl-2">Preferred Timing Range <span className="text-rose-500">*</span></label>
                  <input type="text" name="timingRange" required placeholder="e.g. 6 PM - 9 PM" className="w-full px-6 py-5 bg-white border border-neutral-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all shadow-sm" />
                </div>
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full py-6 bg-neutral-900 text-white font-black uppercase tracking-widest rounded-2xl text-lg hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-600 hover:shadow-[0_20px_40px_rgba(244,63,94,0.3)] hover:-translate-y-1 transition-all duration-300 mt-8 disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting ? 'Sending...' : 'Submit Enrollment'}
              </button>

              {submitStatus && (
                <div className={`p-4 rounded-xl text-center font-bold ${submitStatus.includes('Success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {submitStatus}
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-neutral-900 text-white pt-20 pb-10 px-6 relative z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-rose-500/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 border-t border-neutral-800 pt-10 text-neutral-400 font-medium text-sm relative z-10">
          <p>© {new Date().getFullYear()} Himanshu Portfolio. All rights reserved.</p>
          <p className="text-rose-400 font-bold">200+ Testimonials • USA, CA & IND</p>
        </div>
      </footer>
    </div>
  );
}