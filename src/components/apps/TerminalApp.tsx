import { FormEvent, useState } from 'react'
import { parseCommand } from '../../core/terminal'
import type { AppId, Locale, LocalizedContent } from '../../types'

type Line = { input?: string; output: string[]; tone?: 'error' | 'muted' }

export function TerminalApp({ content, locale, onOpen, onLanguageChange }: { content: LocalizedContent; locale: Locale; onOpen: (appId: AppId) => void; onLanguageChange: (locale: Locale) => void }) {
  const [history, setHistory] = useState<Line[]>([])
  const [input, setInput] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    const command = input.trim()
    if (!command) return
    const result = parseCommand(command, locale)
    if (result.kind === 'clear') { setHistory([]); setInput(''); return }
    if (result.kind === 'open' && result.appId) onOpen(result.appId)
    if (result.kind === 'language' && result.locale) onLanguageChange(result.locale)
    setHistory((current) => [...current, { input: command, output: result.lines, tone: result.kind === 'error' ? 'error' : undefined }])
    setInput('')
  }
  return <div className="terminal-app"><div className="terminal-intro"><span className="terminal-dot" />{content.terminal.subtitle}<span className="terminal-version">bash · safe mode</span></div><div className="terminal-history" aria-live="polite">{history.map((line, index) => <div className="history-block" key={`${line.input}-${index}`}><p><span className="prompt">{content.terminal.prompt}</span>:<span className="path">~</span>$ <span className="command-text">{line.input}</span></p>{line.output.map((output) => <p className={line.tone === 'error' ? 'terminal-error' : 'terminal-output'} key={output}>{output}</p>)}</div>)}<p className="terminal-help-line">{content.terminal.help}</p></div><form className="terminal-form" onSubmit={submit}><label htmlFor="terminal-input"><span className="prompt">{content.terminal.prompt}</span>:<span className="path">~</span>$</label><input aria-label="Terminal command" id="terminal-input" value={input} onChange={(event) => setInput(event.target.value)} placeholder={content.terminal.placeholder} autoComplete="off" spellCheck={false} /></form></div>
}
