"use client";

import { useMemo, useRef, useState } from "react";
import { useEffect } from "react";
import { Activity, AlertTriangle, ArrowLeft, ArrowRight, Check, ClipboardList, ExternalLink, HeartHandshake, Mail, Phone, RotateCcw, ShieldCheck, Wine } from "lucide-react";

type AnswerOption = { label: string; value: number };
type Assessment = {
  id: "gad7" | "phq9" | "audit";
  name: string;
  shortName: string;
  description: string;
  timeframe: string;
  icon: typeof Activity;
  questions: string[];
  options: AnswerOption[][];
  result: (score: number) => { label: string; detail: string; tone: string };
};

const frequencyOptions: AnswerOption[] = [
  { label: "Not at all", value: 0 },
  { label: "Several days", value: 1 },
  { label: "More than half the days", value: 2 },
  { label: "Nearly every day", value: 3 },
];
const EMPTY_ANSWERS: number[] = [];

const gadQuestions = [
  "Feeling nervous, anxious, or on edge",
  "Not being able to stop or control worrying",
  "Worrying too much about different things",
  "Trouble relaxing",
  "Being so restless that it is hard to sit still",
  "Becoming easily annoyed or irritable",
  "Feeling afraid as if something awful might happen",
];

const phqQuestions = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble falling or staying asleep, or sleeping too much",
  "Feeling tired or having little energy",
  "Poor appetite or overeating",
  "Feeling bad about yourself, or that you are a failure or have let yourself or your family down",
  "Trouble concentrating on things, such as reading or watching television",
  "Moving or speaking so slowly that other people could have noticed, or the opposite: being so fidgety or restless that you have been moving around a lot more than usual",
  "Thoughts that you would be better off dead or of hurting yourself in some way",
];

const auditQuestions = [
  "How often do you have a drink containing alcohol?",
  "How many drinks containing alcohol do you have on a typical day when you are drinking?",
  "How often do you have five or more drinks on one occasion?",
  "How often during the last year have you found that you were not able to stop drinking once you had started?",
  "How often during the last year have you failed to do what was normally expected of you because of drinking?",
  "How often during the last year have you needed a first drink in the morning to get yourself going after a heavy drinking session?",
  "How often during the last year have you had a feeling of guilt or remorse after drinking?",
  "How often during the last year have you been unable to remember what happened the night before because of your drinking?",
  "Have you or someone else been injured because of your drinking?",
  "Has a relative, friend, doctor, or other health care worker been concerned about your drinking or suggested you cut down?",
];

const auditFrequency: AnswerOption[] = [
  { label: "Never", value: 0 },
  { label: "Less than monthly", value: 1 },
  { label: "Monthly", value: 2 },
  { label: "Weekly", value: 3 },
  { label: "Daily or almost daily", value: 4 },
];

const assessments: Assessment[] = [
  {
    id: "gad7",
    name: "Anxiety check-in",
    shortName: "GAD-7",
    description: "A brief check-in on common anxiety symptoms.",
    timeframe: "Over the last two weeks",
    icon: Activity,
    questions: gadQuestions,
    options: gadQuestions.map(() => frequencyOptions),
    result: (score) => {
      if (score <= 4) return { label: "Minimal range", detail: "Your responses fall in the minimal symptom range.", tone: "calm" };
      if (score <= 9) return { label: "Mild range", detail: "Your responses fall in the mild symptom range.", tone: "calm" };
      if (score <= 14) return { label: "Moderate range", detail: "Consider discussing these symptoms with a qualified health professional, especially if they affect daily life.", tone: "attention" };
      return { label: "Severe range", detail: "Consider reaching out to a qualified health professional for support and a fuller assessment.", tone: "attention" };
    },
  },
  {
    id: "phq9",
    name: "Mood check-in",
    shortName: "PHQ-9",
    description: "A nine-question check-in on mood and related symptoms.",
    timeframe: "Over the last two weeks",
    icon: HeartHandshake,
    questions: phqQuestions,
    options: phqQuestions.map(() => frequencyOptions),
    result: (score) => {
      if (score <= 4) return { label: "Minimal range", detail: "Your responses fall in the minimal symptom range.", tone: "calm" };
      if (score <= 9) return { label: "Mild range", detail: "Your responses fall in the mild symptom range.", tone: "calm" };
      if (score <= 14) return { label: "Moderate range", detail: "Consider discussing these symptoms with a qualified health professional, particularly if they persist or affect daily life.", tone: "attention" };
      if (score <= 19) return { label: "Moderately severe range", detail: "A conversation with a qualified health professional can help you understand the support options available.", tone: "attention" };
      return { label: "Severe range", detail: "Please reach out to a qualified health professional for timely support and a fuller assessment.", tone: "attention" };
    },
  },
  {
    id: "audit",
    name: "Alcohol use check-in",
    shortName: "AUDIT",
    description: "A check-in on alcohol use and related experiences.",
    timeframe: "Answer based on the period named in each question",
    icon: Wine,
    questions: auditQuestions,
    options: [
      ["Never", "Monthly or less", "2–4 times a month", "2–3 times a week", "4 or more times a week"].map((label, value) => ({ label, value })),
      ["0–2", "3–4", "5–6", "7–9", "10 or more"].map((label, value) => ({ label, value })),
      ...Array.from({ length: 6 }, () => auditFrequency),
      ...Array.from({ length: 2 }, () => [
        { label: "No", value: 0 },
        { label: "Yes, but not in the last year", value: 2 },
        { label: "Yes, in the last year", value: 4 },
      ]),
    ],
    result: (score) => {
      if (score <= 3) return { label: "Zone I · Lower risk", detail: "The attached form describes this range as lower risk. If you have concerns, a health professional can help you review them.", tone: "calm" };
      if (score <= 9) return { label: "Zone II · Risky range", detail: "The attached form recommends a brief conversation about reducing use.", tone: "attention" };
      if (score <= 13) return { label: "Zone III · Harmful range", detail: "The attached form recommends discussing support and follow-up with a health professional.", tone: "attention" };
      return { label: "Zone IV · Higher concern", detail: "The attached form recommends further assessment and support from a qualified provider.", tone: "attention" };
    },
  },
];

const cards = [
  { id: "gad7" as const, icon: Activity, accent: "border-t-[#5BC0DE]", iconColor: "text-[#1c6795]", number: "01" },
  { id: "phq9" as const, icon: HeartHandshake, accent: "border-t-[#24578E]", iconColor: "text-[#24578E]", number: "02" },
  { id: "audit" as const, icon: Wine, accent: "border-t-[#bd8b36]", iconColor: "text-[#8b651f]", number: "03" },
];

export default function ScreeningAssessments() {
  const resultRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<Assessment["id"] | null>(null);
  const [answers, setAnswers] = useState<Record<string, number[]>>({});
  const [difficulty, setDifficulty] = useState<string | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const active = assessments.find(({ id }) => id === activeId) ?? null;
  const currentAnswers = active ? answers[active.id] ?? EMPTY_ANSWERS : EMPTY_ANSWERS;
  const complete = Boolean(active && submitted);
  const stepCount = active ? active.questions.length + (active.id === "phq9" ? 1 : 0) : 0;
  const isImpactStep = active?.id === "phq9" && questionIndex === active.questions.length;
  const hasCurrentAnswer = Boolean(active && (isImpactStep || Number.isInteger(currentAnswers[questionIndex])));
  const score = useMemo(() => currentAnswers.reduce((sum, value) => sum + value, 0), [currentAnswers]);
  const result = active && complete ? active.result(score) : null;
  const phqSafetyFlag = active?.id === "phq9" && complete && currentAnswers[8] > 0;
  const clinicReferral = Boolean(active && complete && (
    (active.id === "gad7" && score >= 15) ||
    (active.id === "phq9" && (score >= 15 || currentAnswers[8] > 0)) ||
    (active.id === "audit" && score >= 14)
  ));
  const progress = active ? Math.round(((complete ? stepCount : questionIndex + 1) / stepCount) * 100) : 0;

  useEffect(() => {
    if (!complete) return;
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [complete, activeId]);

  function start(id: Assessment["id"]) {
    setActiveId(id);
    setAnswers((previous) => ({ ...previous, [id]: [] }));
    setDifficulty(null);
    setQuestionIndex(0);
    setSubmitted(false);
  }

  function setAnswer(questionIndex: number, value: number) {
    if (!active) return;
    setAnswers((previous) => {
      const next = [...(previous[active.id] ?? [])];
      next[questionIndex] = value;
      return { ...previous, [active.id]: next };
    });
  }

  function reset() {
    if (!active) return;
    setAnswers((previous) => ({ ...previous, [active.id]: [] }));
    setDifficulty(null);
    setQuestionIndex(0);
    setSubmitted(false);
  }

  return (
    <section aria-labelledby="screening-title" className="mt-16 overflow-hidden border-y border-[#d5e0e8] bg-[#f3f7f9] sm:mt-20">
      <div className="grid bg-[#14365F] text-white lg:grid-cols-[1.45fr_0.75fr]">
        <div className="border-b border-white/15 px-6 py-9 sm:px-10 sm:py-12 lg:border-b-0 lg:border-r lg:border-white/20 lg:px-12">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#83dcf1]"><span aria-hidden="true" className="h-2 w-2 bg-[#5BC0DE]" />CPSAR · Self-check tools</div>
          <h2 id="screening-title" className="mt-5 max-w-2xl text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.035em]">A private moment to check in.</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#e2edf5] sm:text-base">Choose a short questionnaire. Your answers are scored in this browser and are not saved or sent to CPSAR.</p>
        </div>
        <aside className="flex flex-col justify-center px-6 py-7 sm:px-10 lg:px-9">
          <div className="flex items-center gap-3 text-[#83dcf1]"><ShieldCheck size={19} aria-hidden="true" /><span className="text-xs font-bold uppercase tracking-[0.16em]">Your privacy comes first</span></div>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/90">No account is needed. Your responses stay on this device, and you can leave at any time.</p>
          <div className="mt-5 flex items-center gap-2 border-t border-white/20 pt-4 text-xs font-medium text-[#d4e3ef] sm:text-sm"><ClipboardList size={16} aria-hidden="true" className="text-[#83dcf1]" />About 2–4 minutes each</div>
        </aside>
      </div>

      <div className="px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        {!active ? (
          <>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#d7e1e8] pb-5">
              <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">Begin with what feels relevant</p><h3 className="mt-2 text-2xl font-bold tracking-tight text-[#14365F] sm:text-[1.75rem]">Choose a check-in</h3></div>
              <p className="max-w-sm text-sm leading-6 text-slate-600">Each tool gives a starting point for reflection, not a diagnosis.</p>
            </div>
            <div className="grid items-stretch gap-4 lg:grid-cols-3 lg:gap-5">
              {assessments.map((assessment) => {
                const card = cards.find(({ id }) => id === assessment.id)!;
                const Icon = card.icon;
                return <article key={assessment.id} className={`group flex min-h-[19rem] flex-col border border-slate-200 border-t-[3px] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_14px_34px_-26px_rgba(20,54,95,0.55)] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#5BC0DE] sm:p-6 ${card.accent}`}>
                  <div className="flex items-center justify-between">
                    <span className={`flex size-10 items-center justify-center border border-slate-200 ${card.iconColor}`}><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                    <span className="font-mono text-xs font-semibold tracking-[0.14em] text-slate-500">{card.number} <span aria-hidden="true">/</span> {assessment.shortName}</span>
                  </div>
                  <h4 className="mt-7 text-xl font-bold leading-tight tracking-[-0.02em] text-[#14365F]">{assessment.name}</h4>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{assessment.description}</p>
                  <div className="mt-5 border-t border-slate-200 pt-3">
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-slate-500">Timeframe</p>
                    <p className="mt-1 text-xs leading-5 text-slate-700">{assessment.timeframe}</p>
                  </div>
                  <button type="button" onClick={() => start(assessment.id)} className="mt-auto flex min-h-11 items-center justify-between gap-3 border-t border-slate-200 pt-4 text-left text-sm font-bold text-[#1c6795] transition-colors hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c6795]">
                    Start check-in <span className="transition-transform group-hover:translate-x-1"><ArrowRight size={17} aria-hidden="true" /></span>
                  </button>
                </article>;
              })}
            </div>
            <div className="mt-7 grid gap-3 border-l-[3px] border-[#5BC0DE] bg-white px-4 py-4 text-sm leading-6 text-slate-600 sm:grid-cols-[10rem_1fr] sm:gap-6 sm:px-5"><strong className="text-[#14365F]">Before you begin</strong><p>These questionnaires can help you reflect on symptoms. They do not diagnose a condition or replace care from a qualified health professional.</p></div>
          </>
        ) : (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d7e1e8] pb-4">
              <button type="button" onClick={() => setActiveId(null)} className="inline-flex min-h-11 items-center gap-2 font-semibold text-slate-600 transition-colors hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c6795]"><ArrowLeft size={17} aria-hidden="true" />All check-ins</button>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#1c6795]">{active.shortName} · CPSAR self-check</span>
            </div>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">{active.timeframe}</p><h3 className="mt-2 text-2xl font-bold tracking-tight text-[#14365F] sm:text-3xl">{active.name}</h3></div><p className="text-sm font-semibold tabular-nums text-slate-500">{complete ? "Complete" : `Question ${questionIndex + 1} of ${stepCount}`}</p></div>
            <div className="mt-5 h-1.5 overflow-hidden bg-[#dce6ed]" role="progressbar" aria-label="Questionnaire progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={complete ? 100 : progress}><div className="h-full bg-[#5BC0DE] transition-all duration-500" style={{ width: `${complete ? 100 : progress}%` }} /></div>

            {!complete ? <div className="mt-7">
              {isImpactStep ? <fieldset className="border border-slate-200 border-l-[3px] border-l-[#5BC0DE] bg-white p-5 sm:p-8"><legend className="max-w-full px-2 text-base font-semibold leading-7 text-slate-800 sm:text-lg">How difficult have these problems made it for you to do your work, take care of things at home, or get along with other people?</legend><div className="mt-5 grid gap-3 sm:grid-cols-2">{["Not difficult at all", "Somewhat difficult", "Very difficult", "Extremely difficult"].map((option) => <label key={option} className={`flex min-h-12 cursor-pointer items-center gap-3 border px-4 py-3 text-sm transition focus-within:outline focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-[#2877a7] ${difficulty === option ? "border-[#2877a7] border-l-4 bg-[#eff8fc] text-[#14365F]" : "border-slate-200 text-slate-700 hover:border-sky-300 hover:bg-slate-50"}`}><input type="radio" name="phq9-difficulty" value={option} checked={difficulty === option} onChange={() => setDifficulty(option)} className="h-4 w-4 accent-[#1c6795]" /><span>{option}</span></label>)}</div><p className="mt-3 text-xs text-slate-500">Optional. This question is not included in the PHQ-9 score.</p></fieldset> : <fieldset key={`${active.id}-${questionIndex}`} className="border border-slate-200 border-l-[3px] border-l-[#5BC0DE] bg-white p-5 sm:p-8">
                <legend className="max-w-full px-2 text-base font-semibold leading-7 text-slate-800 sm:text-lg"><span className="mb-3 block font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#2877a7]">Question {String(questionIndex + 1).padStart(2, "0")}</span>{active.questions[questionIndex]}</legend>
                <div className={`mt-5 grid gap-3 ${active.id === "audit" ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
                  {active.options[questionIndex].map((option) => {
                    const selected = currentAnswers[questionIndex] === option.value;
                    return <label key={`${option.label}-${option.value}`} className={`flex min-h-12 cursor-pointer items-center gap-3 border px-4 py-3 text-sm transition focus-within:outline focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-[#2877a7] ${selected ? "border-[#2877a7] border-l-4 bg-[#eff8fc] text-[#14365F]" : "border-slate-200 text-slate-700 hover:border-sky-300 hover:bg-slate-50"}`}>
                      <input type="radio" name={`${active.id}-q${questionIndex}`} value={option.value} checked={selected} onChange={() => setAnswer(questionIndex, option.value)} className="h-4 w-4 shrink-0 accent-[#1c6795]" />
                      <span className="leading-5">{option.label}</span>
                    </label>;
                  })}
                </div>
                {active.id === "phq9" && questionIndex === 8 && <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950"><strong>Please take this question seriously.</strong> Any answer other than “Not at all” will show a reminder to seek support. If you feel in immediate danger, contact local emergency services or go to the nearest emergency department.</div>}
              </fieldset>}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><button type="button" onClick={() => setQuestionIndex((index) => Math.max(0, index - 1))} disabled={questionIndex === 0} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 px-4 font-semibold text-[#14365F] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"><ArrowLeft size={16} aria-hidden="true" />Back</button>{questionIndex < stepCount - 1 ? <button type="button" onClick={() => setQuestionIndex((index) => index + 1)} disabled={!hasCurrentAnswer} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#14365F] px-5 font-semibold text-white transition hover:bg-[#1e4e7e] disabled:cursor-not-allowed disabled:opacity-45">Next<ArrowRight size={16} aria-hidden="true" /></button> : <button type="button" onClick={() => setSubmitted(true)} disabled={!hasCurrentAnswer} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#14365F] px-5 font-semibold text-white transition hover:bg-[#1e4e7e] disabled:cursor-not-allowed disabled:opacity-45"><Check size={16} aria-hidden="true" />Submit and see results</button>}</div>
            </div> : <section ref={resultRef} aria-live="polite" className={`mt-7 border p-5 sm:p-8 ${clinicReferral ? "border-rose-300 border-t-4 bg-[#fffafa]" : "border-slate-200 border-t-4 border-t-[#5BC0DE] bg-white"}`}>
              <div className="grid gap-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <div className={`border-l-[3px] bg-[#f3f7f9] p-5 ${clinicReferral ? "border-l-rose-600" : "border-l-[#5BC0DE]"}`}>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Your score</p>
                  <div className="mt-3 flex items-baseline gap-2"><p className={`text-5xl font-bold leading-none tracking-[-0.04em] tabular-nums ${clinicReferral ? "text-rose-800" : "text-[#14365F]"}`}>{score}</p><p className="text-sm font-medium text-slate-500">/ {active.id === "gad7" ? 21 : active.id === "phq9" ? 27 : 40}</p></div>
                </div>
                <div className="self-center">
                  <p className={`text-xs font-bold uppercase tracking-[0.16em] ${clinicReferral ? "text-rose-800" : "text-[#2877a7]"}`}>{active.shortName} · Screening result</p>
                  <h4 className={`mt-2 flex items-center gap-2 text-2xl font-bold leading-tight ${clinicReferral ? "text-rose-800" : "text-[#14365F]"}`}>{clinicReferral && <AlertTriangle size={22} aria-hidden="true" />}{result?.label}</h4>
                  <p className="mt-3 max-w-2xl leading-7 text-slate-600">{result?.detail}</p>
                  <p className="mt-3 text-xs font-medium text-slate-500">Your responses stay on this device.</p>
                </div>
              </div>
              <div className="mt-7 h-1.5 overflow-hidden bg-slate-200" aria-hidden="true"><div className={`h-full ${clinicReferral ? "bg-rose-600" : "bg-[#5BC0DE]"}`} style={{ width: `${Math.max(3, (score / (active.id === "gad7" ? 21 : active.id === "phq9" ? 27 : 40)) * 100)}%` }} /></div>
              {clinicReferral && <div className="mt-7 border-l-[3px] border-[#5BC0DE] bg-[#f2f7fa] p-5 sm:p-6"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">More support is available</p><h5 className="mt-2 text-lg font-bold text-[#14365F]">Consider contacting Solid Minds Clinic</h5><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Your result is in a higher-concern range. A qualified professional can talk through what you’re experiencing and help you decide on next steps.</p><div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3"><a href="tel:+250788503528" className="inline-flex min-h-11 items-center justify-between gap-2 bg-[#14365F] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1e4e7e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2877a7]"><span className="inline-flex items-center gap-2"><Phone size={16} aria-hidden="true" />Call +250 788 503 528</span><ArrowRight size={15} aria-hidden="true" /></a><a href="mailto:info@solidminds.rw" className="inline-flex min-h-11 items-center justify-between gap-2 border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#14365F] transition hover:border-[#2877a7] hover:bg-sky-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2877a7]"><span className="inline-flex items-center gap-2"><Mail size={16} aria-hidden="true" />Email Solid Minds</span><ArrowRight size={15} aria-hidden="true" /></a><a href="https://solidminds.rw/contact/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-between gap-2 border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#14365F] transition hover:border-[#2877a7] hover:bg-sky-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2877a7]">Visit contact page<ExternalLink size={15} aria-hidden="true" /></a></div></div>}
              {phqSafetyFlag && <div role="alert" className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm leading-6 text-rose-950"><strong className="block text-base">Your answer to question 9 matters, whatever your total score.</strong><span className="mt-1 block">Please contact someone you trust and a qualified mental health professional as soon as possible. If you may act on these thoughts or cannot stay safe, contact local emergency services or go to the nearest emergency department now. You do not have to manage this alone.</span></div>}
              <div className="mt-6 flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between"><p className="max-w-2xl text-xs leading-5 text-slate-500">This is a screening result, not a diagnosis. A qualified professional can interpret it in context. Your answers have not been stored.</p><button type="button" onClick={reset} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 border border-slate-300 bg-white px-4 font-semibold text-[#14365F] transition hover:border-[#2877a7] hover:bg-sky-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2877a7]"><RotateCcw size={16} aria-hidden="true" />Retake</button></div>
            </section>}
          </div>
        )}
      </div>
    </section>
  );
}
