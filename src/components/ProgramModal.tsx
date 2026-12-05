import React, {useEffect} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, BookOpen, CheckCircle2, Clock, GraduationCap, X} from 'lucide-react';
import type {AcademicProgram} from '../types/university';
import {EASE_CURVE} from './MotionPrimitives';

interface ProgramModalProps {
  program: AcademicProgram | null;
  onClose: () => void;
  onInquire: (programTitle: string) => void;
}

export function ProgramModal({program, onClose, onInquire}: ProgramModalProps) {
  useEffect(() => {
    if (!program) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [program, onClose]);

  return (
    <AnimatePresence>
      {program && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061325]/70 backdrop-blur-xs p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
        >
          <motion.div
            initial={{opacity: 0, y: 16, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.98}}
            transition={{duration: 0.25, ease: EASE_CURVE}}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl"
          >
            <div className="bg-[#0B1F3A] text-white px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#DFBA4C] font-medium">
                  {program.level} · {program.departmentName} · Editable Sample Outline
                </p>
                <h3
                  id="program-modal-title"
                  className="font-serif text-xl sm:text-2xl font-bold mt-1 text-white"
                >
                  {program.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close program details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {program.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-200 py-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-[#9A7414]" />
                    <span>Duration</span>
                  </div>
                  <p className="text-sm font-semibold text-[#0B1F3A] mt-1">{program.duration}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <BookOpen className="h-3.5 w-3.5 text-[#9A7414]" />
                    <span>Credit Structure</span>
                  </div>
                  <p className="text-sm font-semibold text-[#0B1F3A] mt-1">
                    {program.creditHours}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <GraduationCap className="h-3.5 w-3.5 text-[#9A7414]" />
                    <span>Level</span>
                  </div>
                  <p className="text-sm font-semibold text-[#0B1F3A] mt-1">{program.level}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#0B1F3A]">
                  Sample Eligibility Guideline
                </h4>
                <p className="text-sm text-slate-600 mt-1">{program.eligibility}</p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#0B1F3A] mb-2.5">
                  Sample Core Curriculum Areas (Editable)
                </h4>
                <ul className="space-y-2">
                  {program.sampleModules.map((mod) => (
                    <li key={mod} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-[#9A7414] shrink-0 mt-0.5" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600">
                Note: This is an editable sample academic structure provided for website preview.
                Confirm verified degree offerings and official criteria with the Islamabad Campus
                Admissions Office at <span className="font-mono font-medium">051-8439901</span>.
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => onInquire(program.title)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-sm font-semibold text-white hover:bg-[#132E53] transition-colors cursor-pointer"
                >
                  <span>Request Admissions Guidance</span>
                  <ArrowRight className="h-4 w-4 text-[#DFBA4C]" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
