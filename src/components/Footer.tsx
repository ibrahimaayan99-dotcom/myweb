import React from 'react';
import {ExternalLink, MapPin, Phone, Clock} from 'lucide-react';
import {INSTITUTION} from '../data/universityData';
import type {PageId} from '../types/university';
import {UniversityCrest} from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const quickLinks: {id: PageId; label: string}[] = [
    {id: 'home', label: 'Home'},
    {id: 'about', label: 'About Us'},
    {id: 'campus-life', label: 'Campus Life'},
    {id: 'facilities', label: 'Facilities'},
    {id: 'gallery', label: 'Campus Gallery'},
    {id: 'news', label: 'News & Events'},
  ];

  const academicLinks: {id: PageId; label: string}[] = [
    {id: 'academics', label: 'Academics Overview'},
    {id: 'departments', label: 'Departments'},
    {id: 'admissions', label: 'Admissions & Inquiry'},
    {id: 'contact', label: 'Campus Location & Contact'},
  ];

  return (
    <footer className="bg-[#061325] text-slate-200 border-t border-[#C59B27]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* University Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <UniversityCrest className="h-10 w-10 shrink-0" />
              <div>
                <h2 className="font-serif text-xl font-bold text-white leading-tight">
                  {INSTITUTION.name}
                </h2>
                <p className="text-xs text-[#DFBA4C] mt-0.5">
                  Farash Town Phase I, Islamabad
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Dedicated to accessible, structured higher education in Islamabad with purposeful
              learning spaces, academic advising, and student support.
            </p>
            <div className="pt-2">
              <p className="text-xs text-slate-400">
                Official social channels are linked strictly upon verification by campus
                administration.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-slate-300 hover:text-[#DFBA4C] transition-colors text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Academic Links</h3>
            <ul className="space-y-2.5 text-sm">
              {academicLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-slate-300 hover:text-[#DFBA4C] transition-colors text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact Information */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold text-white mb-4">Campus Contact</h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <MapPin className="h-4 w-4 text-[#DFBA4C] shrink-0 mt-1" />
              <span>{INSTITUTION.address}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <Phone className="h-4 w-4 text-[#DFBA4C] shrink-0" />
              <a
                href={INSTITUTION.phoneHref}
                className="font-mono text-white hover:text-[#DFBA4C] transition-colors tabular-nums"
              >
                {INSTITUTION.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-300">
              <Clock className="h-4 w-4 text-[#DFBA4C] shrink-0" />
              <span>{INSTITUTION.officeHours}</span>
            </div>
            <div className="pt-2">
              <a
                href={INSTITUTION.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFBA4C] hover:text-white transition-colors"
              >
                <span>View Campus on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {INSTITUTION.name}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Sample program & event items are marked editable pending official prospectus updates.
          </p>
        </div>
      </div>
    </footer>
  );
}
