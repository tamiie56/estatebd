import { useSyncExternalStore } from 'react'
import { Moon, Sun } from 'lucide-react'
const subs = new Set<() => void>()
const get = (k: string) => { try { return localStorage.getItem('estatebd:' + k) } catch { return null } }
const set = (k: string, v: string) => { try { localStorage.setItem('estatebd:' + k, v) } catch { /* ignore */ } apply(); subs.forEach(f => f()) }
const apply = () => document.documentElement.classList.toggle('dark', get('theme') === 'dark')
apply()
const use = (k: string) => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => get(k))
const bn: Record<string, string> = { Home:'হোম', Projects:'প্রকল্পসমূহ', Ongoing:'চলমান', 'Ready Flats':'রেডি ফ্ল্যাট', 'Landowner/JV':'জমির মালিক/জেভি', Contact:'যোগাযোগ', About:'আমাদের সম্পর্কে', 'Sign In':'সাইন ইন', 'Book a Visit':'ভিজিট বুক করুন',
  'Homes and workplaces, built to be handed over':'আপনার বাসা ও কর্মস্থল, সময়মতো হস্তান্তরের জন্য', 'Explore our projects in Dhaka and Chattogram.':'ঢাকা ও চট্টগ্রামে আমাদের প্রকল্পগুলো দেখুন।',
  Location:'এলাকা', 'Property type':'প্রপার্টির ধরন', Status:'অবস্থা', 'Price range':'দামের সীমা', Any:'যেকোনো', Dhaka:'ঢাকা', Chattogram:'চট্টগ্রাম', Residential:'আবাসিক', Commercial:'বাণিজ্যিক', Plot:'প্লট', Upcoming:'আসন্ন', Ready:'রেডি', Search:'খুঁজুন',
  'Featured projects':'নির্বাচিত প্রকল্প', 'View Details':'বিস্তারিত দেখুন', 'Book a visit':'ভিজিট বুক করুন', 'My property':'আমার প্রপার্টি', 'Payment schedule':'পেমেন্ট শিডিউল', 'Money receipts':'মানি রিসিট', 'Construction progress':'নির্মাণ অগ্রগতি', 'Document vault':'ডকুমেন্ট ভল্ট',
  'Search Ready Flats':'রেডি ফ্ল্যাট খুঁজুন', 'EMI Calculator':'কিস্তি ক্যালকুলেটর', 'Book a Site Visit':'সাইট ভিজিট বুক করুন', 'Landowner / JV Inquiry':'জমির মালিক / জেভি অনুসন্ধান', 'Contact Sales':'সেলসে যোগাযোগ', 'Quick help':'দ্রুত সহায়তা' }
export function useT() { const lang = use('lang'); return (s: string) => (lang === 'bn' && bn[s]) || s }
export function ThemeToggle() {
  const dark = use('theme') === 'dark'
  return <button aria-label={dark ? 'Use light theme' : 'Use dark theme'} onClick={() => set('theme', dark ? 'light' : 'dark')}>{dark ? <Sun size={20} /> : <Moon size={20} />}</button>
}
export function LangToggle() {
  const bnOn = use('lang') === 'bn'
  return <button className="text-sm font-semibold" aria-label={bnOn ? 'Switch to English' : 'Switch to Bangla'} title={bnOn ? 'Switch to English' : 'Switch to Bangla'} onClick={() => set('lang', bnOn ? 'en' : 'bn')}><span><span className={bnOn ? 'font-extrabold text-growth' : 'opacity-60'}>B</span>/<span className={bnOn ? 'opacity-60' : 'font-extrabold text-growth'}>E</span></span></button>
}
