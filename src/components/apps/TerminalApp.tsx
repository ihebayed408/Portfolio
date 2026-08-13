import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react'
import { autocomplete, parseCommand } from '../../core/terminal'
import type { AppId, Locale, LocalizedContent } from '../../types'

type Line = { input: string; output: string[]; tone?: 'error' | 'muted'; cwd: string }

export function TerminalApp({ content, locale, onOpen, onLanguageChange }: { content: LocalizedContent; locale: Locale; onOpen: (appId: AppId) => void; onLanguageChange: (locale: Locale) => void }) {
  const [history, setHistory] = useState<Line[]>([])
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyCursor, setHistoryCursor] = useState(-1)
  const [cwd, setCwd] = useState('~')
  const [input, setInput] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!commandHistory.length) return
      const next = historyCursor < 0 ? commandHistory.length - 1 : Math.max(0, historyCursor - 1)
      setHistoryCursor(next)
      setInput(commandHistory[next])
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyCursor < 0) return
      const next = historyCursor + 1
      if (next >= commandHistory.length) {
        setHistoryCursor(-1)
        setInput('')
      } else {
        setHistoryCursor(next)
        setInput(commandHistory[next])
      }
      return
    }
    if (event.key === 'Tab') {
      event.preventDefault()
      const suggestions = autocomplete(input)
      if (suggestions.length === 1) setInput(suggestions[0])
      return
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'l') {
      event.preventDefault()
      setHistory([])
    }
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const command = input.trim()
    if (!command) return
    const commandCwd = cwd
    const result = parseCommand(command, locale, commandCwd)
    setCommandHistory((current) => [...current, command])
    setHistoryCursor(-1)
    setCwd(result.cwd)
    if (result.kind === 'clear') { setHistory([]); setInput(''); return }
    if (result.kind === 'open' && result.appId) onOpen(result.appId)
    if (result.kind === 'language' && result.locale) onLanguageChange(result.locale)
    setHistory((current) => [...current, { input: command, output: result.lines, cwd: commandCwd, tone: result.kind === 'error' ? 'error' : undefined }])
    setInput('')
  }
  return <div className="terminal-app"><div className="terminal-intro"><span className="terminal-dot" />{content.terminal.subtitle}<span className="terminal-version">bash · safe mode</span></div><div className="terminal-history" aria-live="polite">{history.map((line, index) => <div className="history-block" key={`${line.input}-${index}`}><p><span className="prompt">{content.terminal.prompt}</span>:<span className="path">{line.cwd}</span>$ <span className="command-text">{line.input}</span></p>{line.output.map((output, outputIndex) => <p className={line.tone === 'error' ? 'terminal-error' : 'terminal-output'} key={`${output}-${outputIndex}`}>{output}</p>)}</div>)}<p className="terminal-help-line">{content.terminal.help}</p></div><form className="terminal-form" onSubmit={submit}><label htmlFor="terminal-input"><span className="prompt">{content.terminal.prompt}</span>:<span className="path">{cwd}</span>$</label><input ref={inputRef} aria-label="Terminal command" id="terminal-input" value={input} onChange={(event) => { setInput(event.target.value); setHistoryCursor(-1) }} onKeyDown={handleKeyDown} placeholder={content.terminal.placeholder} autoComplete="off" spellCheck={false} /></form></div>
}
