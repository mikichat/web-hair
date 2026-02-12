import React from 'react';
import { Scissors, Calendar, MapPin, Phone, Instagram, Star, Clock, Sparkles } from 'lucide-react';

export default function Page() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#2c2c2c] font-sans selection:bg-rose-100 selection:text-rose-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-xl z-50 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-rose-500 p-2 rounded-full">
              <Scissors className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic">Luxe Hair</span>
          </div>
          <div className="hidden md:flex gap-10 text-sm font-bold tracking-widest uppercase opacity-60">
            <a href="#about" className="hover:opacity-100 transition-opacity">Style</a>
            <a href="#menu" className="hover:opacity-100 transition-opacity">Menu</a>
            <a href="#contact" className="hover:opacity-100 transition-opacity">Reserve</a>
          </div>
          <button className="bg-neutral-900 text-white px-6 py-2.5 rounded-full text-xs font-black tracking-widest uppercase hover:bg-rose-600 transition-all shadow-xl shadow-neutral-200">
            Book Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-rose-50 text-rose-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
              <Sparkles className="w-4 h-4" /> Best Styling 2026
            </div>
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter uppercase">
              Your <br/><span className="text-rose-500">Masterpiece</span> <br/>Starts Here.
            </h1>
            <p className="text-lg md:text-xl text-neutral-400 font-medium leading-relaxed max-w-lg">
              트렌디한 감각과 섬세한 기술로 당신의 숨겨진 아름다움을 찾아드립니다. 최고의 스타일리스트와 함께하는 프리미엄 헤어 살롱.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#contact" className="bg-rose-500 text-white px-10 py-5 rounded-2xl font-black text-xl text-center hover:bg-rose-600 transition-all shadow-2xl shadow-rose-200">
                실시간 예약하기
              </a>
              <a href="#menu" className="bg-white border-2 border-neutral-100 text-neutral-900 px-10 py-5 rounded-2xl font-black text-xl text-center hover:bg-neutral-50 transition-all">
                가격 안내
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-rose-100 rounded-full blur-3xl opacity-60 animate-pulse"></div>
            <div className="relative h-[600px] w-full rounded-[40px] overflow-hidden shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1200" 
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                alt="Hair Styling"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Service Menu */}
      <section id="menu" className="py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-black tracking-tighter uppercase">Service Menu</h2>
            <p className="text-neutral-400 font-medium tracking-widest uppercase text-xs italic underline decoration-rose-500 decoration-2 underline-offset-8">Premium Styling selection</p>
          </div>
          
          <div className="space-y-6">
            {[
              { name: "Design Cut", price: "35,000", desc: "고객님의 두상과 모질을 고려한 1:1 퍼스널 디자인 컷" },
              { name: "Signature Color", price: "120,000", desc: "퍼스널 컬러 진단을 통한 맞춤형 프리미엄 염색" },
              { name: "Volume Magic Perm", price: "180,000", desc: "매끄러운 결감과 자연스러운 볼륨감을 선사하는 펌" },
              { name: "Root Volume", price: "60,000", desc: "꺼진 볼륨을 살려 얼굴형을 보완하는 뿌리 볼륨" },
              { name: "Head Spa Clinic", price: "80,000", desc: "두피 진정과 모발 영양을 동시에 챙기는 힐링 케어" }
            ].map((item, i) => (
              <div key={i} className="group p-8 rounded-3xl border border-neutral-50 hover:border-rose-100 hover:bg-rose-50/30 transition-all flex justify-between items-center">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black tracking-tight group-hover:text-rose-600 transition-colors">{item.name}</h3>
                  <p className="text-neutral-400 text-sm font-medium">{item.desc}</p>
                </div>
                <div className="text-2xl font-black text-rose-500">₩{item.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-neutral-900 text-white pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-20">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="bg-rose-500 p-2 rounded-full">
                <Scissors className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase italic">Luxe Hair</span>
            </div>
            <p className="text-neutral-500 font-medium leading-relaxed">
              오전 10:00 - 오후 08:00 (매주 화요일 정기휴무)<br/>
              서울 강남구 테헤란로 123 럭스빌딩 2층
            </p>
          </div>
          <div className="space-y-6">
            <h4 className="text-xs font-black tracking-[0.3em] uppercase text-rose-500">Contact Us</h4>
            <div className="space-y-4 text-xl font-bold">
              <div className="flex items-center gap-4 hover:text-rose-400 transition-colors cursor-pointer">
                <Phone className="w-6 h-6" /> 02-1234-5678
              </div>
              <div className="flex items-center gap-4 hover:text-rose-400 transition-colors cursor-pointer">
                <Instagram className="w-6 h-6" /> @luxehair_salon
              </div>
            </div>
          </div>
          <div className="space-y-6">
             <h4 className="text-xs font-black tracking-[0.3em] uppercase text-rose-500">Quick Link</h4>
             <button className="w-full bg-white text-neutral-900 py-5 rounded-2xl font-black text-xl hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center gap-3">
               <Calendar className="w-6 h-6" /> 실시간 예약
             </button>
          </div>
        </div>
        <div className="mt-32 pt-12 border-t border-neutral-800 text-center">
          <p className="text-neutral-600 text-[10px] font-black tracking-[0.4em] uppercase">© 2026 LUXE HAIR SALON. PREMIUM QUALITY BEAUTY.</p>
        </div>
      </footer>
    </div>
  );
}
