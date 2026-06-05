'use client'

import { useState } from 'react'
import { stepsMap, type Option, type ResultPage, type PeptideResult } from '../data/questions'

export default function Questionnaire() {
  const [history, setHistory] = useState<string[]>(['start'])
  const [resultPage, setResultPage] = useState<ResultPage | null>(null)

  const currentStep = stepsMap[history[history.length - 1]]
  const isStart = history.length === 1 && !resultPage
  const showBack = history.length > 1 || resultPage !== null

  function handleOption(option: Option) {
    if (option.resultPage) {
      setResultPage(option.resultPage)
    } else if (option.nextStepId) {
      setHistory((prev) => [...prev, option.nextStepId!])
    }
  }

  function handleBack() {
    if (resultPage !== null) {
      setResultPage(null)
    } else {
      setHistory((prev) => prev.slice(0, -1))
    }
  }

  function handleReset() {
    setHistory(['start'])
    setResultPage(null)
  }

  return (
    <div className="min-h-screen bg-[#0c0c11] flex flex-col">
      {/* Header */}
      <header className="px-6 py-5">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={handleReset}
            className="text-xl font-bold tracking-tight text-white hover:text-indigo-400 transition-colors"
          >
            ascend<span className="text-indigo-500">.io</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10">
        <div className={`w-full transition-all ${resultPage && !('placeholder' in resultPage && resultPage.placeholder) ? 'max-w-4xl' : 'max-w-xl'}`}>

          {/* Back button */}
          {showBack && (
            <button
              onClick={handleBack}
              className="mb-8 flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
          )}

          {resultPage ? (
            'results' in resultPage ? (
              <ResultsView resultPage={resultPage} onReset={handleReset} />
            ) : (
              <PlaceholderView resultPage={resultPage} onReset={handleReset} />
            )
          ) : (
            <QuestionView step={currentStep} isStart={isStart} onOption={handleOption} />
          )}
        </div>
      </main>
    </div>
  )
}

function QuestionView({
  step,
  isStart,
  onOption,
}: {
  step: (typeof stepsMap)[string]
  isStart: boolean
  onOption: (option: Option) => void
}) {
  return (
    <div>
      {isStart && (
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold text-indigo-400 tracking-widest uppercase mb-3">
            Peptide Intelligence
          </p>
          <h1 className="text-4xl font-bold text-white leading-tight">
            Find your stack.
          </h1>
          <p className="text-slate-400 mt-3 text-base">
            Knowledge is power.
          </p>
        </div>
      )}

      {/* ── INTRO SECTION ── Edit the text below to customise your introduction */}
      {isStart && (
        <div className="mb-8 bg-[#13131a] rounded-2xl border border-[#2a2a3a] px-6 py-5">
          <h2 className="text-sm font-semibold text-slate-200 mb-2">What is ascend.io?</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            {/* Replace this with your own intro text */}
            In the world today, the people who are ahead of everyone else are the ones who simply know
            the most. Therefore, I created ascend.io in order to give you the solutions to your
            problems so that you can look better, feel better, and ascend.
          </p>
        </div>
      )}

      {!isStart && (
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{step.question}</h2>
      )}

      {isStart && (
        <p className="text-center text-sm text-slate-500 mb-5">{step.question}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {step.options.map((option) => (
          <button
            key={option.label}
            onClick={() => onOption(option)}
            className="group relative p-6 bg-[#13131a] rounded-2xl border border-[#2a2a3a] text-left hover:border-indigo-500 hover:bg-[#16162a] hover:shadow-xl hover:shadow-indigo-950 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <div className="flex flex-col gap-1.5">
              <span className="text-base font-semibold text-slate-200 group-hover:text-indigo-400 transition-colors">
                {option.label}
              </span>
              {option.description && (
                <span className="text-xs text-slate-500 font-normal leading-relaxed">
                  {option.description}
                </span>
              )}
            </div>
            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-600 group-hover:text-indigo-500 transition-colors text-lg">
              →
            </span>
          </button>
        ))}
      </div>

      {isStart && (
        <div className="mt-10">
          <FeedbackForm />
        </div>
      )}
    </div>
  )
}

function FeedbackForm() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!message.trim()) return
    setStatus('sending')
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return <p className="text-center text-xs text-slate-600">Feedback received. Thanks.</p>
  }

  return (
    <div className="text-center">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
        >
          Suggestions?
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2 items-start justify-center">
          <textarea
            autoFocus
            placeholder="What's on your mind?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={2}
            required
            className="bg-[#13131a] border border-[#2a2a3a] rounded-lg px-3 py-2 text-xs text-slate-400 placeholder-slate-600 focus:outline-none focus:border-slate-500 transition-colors resize-none w-64"
          />
          <div className="flex flex-col gap-1.5">
            <button
              type="submit"
              disabled={status === 'sending' || !message.trim()}
              className="px-3 py-2 rounded-lg bg-[#13131a] border border-[#2a2a3a] text-xs text-slate-400 hover:border-slate-500 hover:text-slate-200 disabled:opacity-40 transition-colors"
            >
              {status === 'sending' ? '...' : 'Send'}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-3 py-2 rounded-lg text-xs text-slate-600 hover:text-slate-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
      {status === 'error' && (
        <p className="text-xs text-red-500 mt-1">Something went wrong.</p>
      )}
    </div>
  )
}

function ResultsView({
  resultPage,
  onReset,
}: {
  resultPage: Extract<ResultPage, { results: PeptideResult[] }>
  onReset: () => void
}) {
  const peptides = resultPage.results
  const comparisonRows = resultPage.comparisonRows

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs font-semibold text-indigo-400 tracking-widest uppercase mb-3">
          {resultPage.category}
        </p>
        <h2 className="text-2xl font-bold text-white">Compound overview</h2>
        <p className="text-slate-500 mt-2 text-sm leading-relaxed">
          Three compounds are commonly used for fat loss. Below is a breakdown of how they work,
          how effective they are, and how they differ from each other.
        </p>
      </div>

      {/* Per-compound detail cards */}
      <div className="flex flex-col gap-4 mb-6">
        {peptides.map((peptide) => (
          <div key={peptide.name} className="bg-[#13131a] rounded-2xl border border-[#2a2a3a] px-6 py-5">
            <div className="flex items-baseline justify-between gap-4 mb-1">
              <h3 className="text-base font-bold text-white">{peptide.name}</h3>
              <span className="text-xs text-slate-500 shrink-0">{peptide.dosage}</span>
            </div>
            <p className="text-xs text-slate-500 mb-3">{peptide.tagline}</p>
            <p className="text-sm text-slate-400 leading-relaxed">{peptide.description}</p>
          </div>
        ))}
      </div>

      {/* Comparison table */}
      <div className="bg-[#13131a] rounded-2xl border border-[#2a2a3a] overflow-hidden mb-5">
        <div className="px-5 py-4 border-b border-[#2a2a3a]">
          <h3 className="text-sm font-semibold text-slate-200">At a glance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#2a2a3a]">
                <th className="text-left px-5 py-3 text-slate-500 font-medium w-32"></th>
                {peptides.map((p) => (
                  <th key={p.name} className="px-5 py-3 text-slate-200 font-semibold text-center">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <tr key={row.key} className={i % 2 === 0 ? 'bg-[#0f0f16]' : ''}>
                  <td className="px-5 py-3 text-slate-500 font-medium whitespace-nowrap">
                    {row.label}
                  </td>
                  {peptides.map((p) => (
                    <td key={p.name} className="px-5 py-3 text-slate-300 text-center">
                      {p.comparison[row.key]}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="px-5 py-3 text-slate-500 font-medium">Source</td>
                {peptides.map((p) => (
                  <td key={p.name} className="px-5 py-3 text-center">
                    <a
                      href={p.affiliateLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-indigo-400 hover:text-indigo-300 underline underline-offset-2 transition-colors"
                    >
                      Find a supplier →
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <button
        onClick={onReset}
        className="w-full py-3 rounded-2xl bg-[#13131a] border border-[#2a2a3a] text-sm text-slate-500 hover:border-indigo-700 hover:text-indigo-400 transition-all"
      >
        Start over
      </button>
    </div>
  )
}

function PlaceholderView({
  resultPage,
  onReset,
}: {
  resultPage: ResultPage
  onReset: () => void
}) {
  return (
    <div>
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-950 border border-indigo-900 mb-5">
          <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714a2.25 2.25 0 001.659 2.591l.414.164a2.25 2.25 0 001.272 0l.414-.164a2.25 2.25 0 001.659-2.591V3.104m-4.5 0c.251.023.501.05.75.082M19.5 14.5l-4.091-3.591" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white">{resultPage.category}</h2>
        <p className="text-slate-500 mt-2 text-sm">Your protocol is being built.</p>
      </div>

      <div className="bg-[#13131a] rounded-2xl border border-dashed border-[#2a2a3a] p-8 text-center">
        <div className="w-8 h-8 rounded-full bg-indigo-950 border border-indigo-900 flex items-center justify-center mx-auto mb-4">
          <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-sm font-medium text-slate-300">
          {resultPage.category} recommendations
        </p>
        <p className="text-xs text-slate-500 mt-1">Coming soon</p>
      </div>

      <button
        onClick={onReset}
        className="mt-5 w-full py-3 rounded-2xl bg-[#13131a] border border-[#2a2a3a] text-sm text-slate-500 hover:border-indigo-700 hover:text-indigo-400 transition-all"
      >
        Start over
      </button>
    </div>
  )
}
