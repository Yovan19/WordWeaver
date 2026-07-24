import { useMemo, useRef, useState } from 'react';

const getWordCount = (value) => value.trim().split(/\s+/).filter(Boolean).length;

export default function WordWeaver() {
  const [text, setText] = useState('');
  const [status, setStatus] = useState('');
  const textareaRef = useRef(null);
  const wordCount = useMemo(() => getWordCount(text), [text]);
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const transform = (operation) => {
    const transformations = {
      uppercase: (value) => value.toUpperCase(),
      lowercase: (value) => value.toLowerCase(),
      spaces: (value) => value.replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim(),
    };
    setText(transformations[operation]);
    setStatus('Text updated.');
  };

  const copyText = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied to clipboard.');
    } catch {
      textareaRef.current?.select();
      document.execCommand('copy');
      window.getSelection()?.removeAllRanges();
      setStatus('Copied to clipboard.');
    }
  };

  const clearText = () => {
    setText('');
    setStatus('Text cleared.');
    textareaRef.current?.focus();
  };

  return (
    <section className="workspace" id="workspace" aria-labelledby="workspace-title">
      <div className="workspace__intro">
        <p className="eyebrow">Text utility</p>
        <h1 id="workspace-title">Write with clarity.</h1>
        <p>Transform, clean up, and understand your text in one focused workspace.</p>
      </div>
      <div className="editor-card">
        <label className="editor-label" htmlFor="text-input">Your text</label>
        <textarea ref={textareaRef} id="text-input" value={text} onChange={(event) => setText(event.target.value)} placeholder="Start typing or paste your text here…" rows="12" aria-describedby="text-help" />
        <p className="editor-help" id="text-help">Your text stays in this browser and is never sent anywhere.</p>
        <div className="actions" aria-label="Text actions">
          <button type="button" onClick={() => transform('uppercase')} disabled={!text}>UPPERCASE</button>
          <button type="button" onClick={() => transform('lowercase')} disabled={!text}>lowercase</button>
          <button type="button" onClick={() => transform('spaces')} disabled={!text}>Clean spacing</button>
          <button type="button" onClick={copyText} disabled={!text}>Copy text</button>
          <button type="button" className="button--quiet" onClick={clearText} disabled={!text}>Clear</button>
        </div>
        <p className="sr-only" role="status" aria-live="polite">{status}</p>
      </div>
      <div className="insights" aria-label="Text summary">
        <article><span>Words</span><strong>{wordCount}</strong></article>
        <article><span>Characters</span><strong>{text.length}</strong></article>
        <article><span>Read time</span><strong>{wordCount ? `${readingTime} min` : '—'}</strong></article>
      </div>
      <section className="preview" aria-labelledby="preview-title">
        <h2 id="preview-title">Preview</h2>
        <p>{text || 'Your formatted text will appear here.'}</p>
      </section>
    </section>
  );
}
