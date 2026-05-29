// Spazio tweaks — three expressive controls that reshape the whole site feel.
// Tweaks: Palette (4 palettes), Type voice (3 pairings), Pace (3 densities).

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "warm-clay",
  "typeVoice": "editorial",
  "pace": "regular"
}/*EDITMODE-END*/;

// ─── Palette presets ───
// Each tweaks: paper / paper2 / paper3 / ink / ink2 / ink3 / ink4 / accent / accent-deep / accent2
const PALETTES = {
  'warm-clay': {
    name: 'Warm clay',
    swatch: ['#f6f2ec', '#b5451b', '#1c1917', '#c89a3a'],
    css: {
      '--paper':     '#f6f2ec',
      '--paper2':    '#ede7dc',
      '--paper3':    '#e0d8c9',
      '--ink':       '#1c1917',
      '--ink2':      '#44403c',
      '--ink3':      '#78716c',
      '--ink4':      '#a8a29e',
      '--clay':      '#b5451b',
      '--clay-deep': '#8f3412',
      '--ochre':     '#c89a3a',
      '--line':      'rgba(28,25,23,0.10)',
      '--line2':     'rgba(28,25,23,0.06)',
    }
  },
  'cool-press': {
    name: 'Cool press',
    swatch: ['#eef0f2', '#2b4a7a', '#0f1419', '#7a8a9a'],
    css: {
      '--paper':     '#eef0f2',
      '--paper2':    '#e2e6ea',
      '--paper3':    '#d2d8de',
      '--ink':       '#0f1419',
      '--ink2':      '#2e353d',
      '--ink3':      '#5a6470',
      '--ink4':      '#9aa3ad',
      '--clay':      '#2b4a7a',
      '--clay-deep': '#1d3559',
      '--ochre':     '#7a8a9a',
      '--line':      'rgba(15,20,25,0.10)',
      '--line2':     'rgba(15,20,25,0.06)',
    }
  },
  'off-white': {
    name: 'Off-white',
    swatch: ['#fafaf7', '#1c1917', '#525252', '#a8a29e'],
    css: {
      '--paper':     '#fafaf7',
      '--paper2':    '#f1f0eb',
      '--paper3':    '#e6e4dd',
      '--ink':       '#1c1917',
      '--ink2':      '#403e3a',
      '--ink3':      '#737067',
      '--ink4':      '#a8a29e',
      '--clay':      '#1c1917',
      '--clay-deep': '#000000',
      '--ochre':     '#a8a29e',
      '--line':      'rgba(28,25,23,0.10)',
      '--line2':     'rgba(28,25,23,0.06)',
    }
  },
  'ochre-press': {
    name: 'Deep clay',
    swatch: ['#f0e8d2', '#7a3208', '#1a1815', '#c89a3a'],
    css: {
      '--paper':     '#f0e8d2',
      '--paper2':    '#e3dac0',
      '--paper3':    '#d2c6a8',
      '--ink':       '#1a1815',
      '--ink2':      '#3a3530',
      '--ink3':      '#6f6a5c',
      '--ink4':      '#a8a08c',
      '--clay':      '#7a3208',
      '--clay-deep': '#5a2806',
      '--ochre':     '#c89a3a',
      '--line':      'rgba(26,24,21,0.12)',
      '--line2':     'rgba(26,24,21,0.06)',
    }
  }
};

// ─── Type voices ───
const TYPE_VOICES = {
  'editorial': {
    name: 'Editorial',
    googleFont: 'Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Mono:wght@300;400;500&family=Inter:wght@300;400;500;600',
    css: {
      '--serif':       `'Cormorant Garamond', 'Times New Roman', serif`,
      '--mono':        `'DM Mono', ui-monospace, monospace`,
      '--sans':        `'Inter', system-ui, sans-serif`,
      '--display-weight': '300',
      '--display-letter': '-0.025em',
      '--display-line':   '0.93',
    }
  },
  'industrial': {
    name: 'Industrial',
    googleFont: 'JetBrains+Mono:wght@300;400;500;600&family=Inter+Tight:wght@300;400;500;600;700&family=DM+Mono:wght@300;400;500',
    css: {
      '--serif':       `'Inter Tight', system-ui, sans-serif`,
      '--mono':        `'JetBrains Mono', ui-monospace, monospace`,
      '--sans':        `'Inter Tight', system-ui, sans-serif`,
      '--display-weight': '500',
      '--display-letter': '-0.04em',
      '--display-line':   '0.95',
    }
  },
  'modern-serif': {
    name: 'Modern serif',
    googleFont: 'Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,300;1,9..144,400&family=JetBrains+Mono:wght@300;400&family=Inter:wght@400;500;600',
    css: {
      '--serif':       `'Fraunces', 'Times New Roman', serif`,
      '--mono':        `'JetBrains Mono', ui-monospace, monospace`,
      '--sans':        `'Inter', system-ui, sans-serif`,
      '--display-weight': '300',
      '--display-letter': '-0.035em',
      '--display-line':   '0.92',
    }
  }
};

// ─── Pace presets ───
const PACES = {
  'tight': {
    name: 'Tight',
    css: {
      '--pace-section': '76px',
      '--pace-section-lg': '88px',
      '--pace-display-mult': '0.82',
      '--pace-gap':     '40px',
    }
  },
  'regular': {
    name: 'Regular',
    css: {
      '--pace-section': '120px',
      '--pace-section-lg': '140px',
      '--pace-display-mult': '1',
      '--pace-gap':     '60px',
    }
  },
  'spacious': {
    name: 'Spacious',
    css: {
      '--pace-section': '160px',
      '--pace-section-lg': '200px',
      '--pace-display-mult': '1.18',
      '--pace-gap':     '80px',
    }
  }
};

// ─── Apply tweaks to <html> ───
function applyTweaks(t) {
  const root = document.documentElement;
  const merged = {
    ...PALETTES[t.palette].css,
    ...TYPE_VOICES[t.typeVoice].css,
    ...PACES[t.pace].css,
  };
  for (const [k, v] of Object.entries(merged)) {
    root.style.setProperty(k, v);
  }
  // Mark body for any voice-specific styles
  document.body.dataset.typeVoice = t.typeVoice;
  document.body.dataset.palette = t.palette;
  document.body.dataset.pace = t.pace;

  // Load Google Font if not already
  const fontKey = `font-${t.typeVoice}`;
  if (!document.getElementById(fontKey)) {
    const link = document.createElement('link');
    link.id = fontKey;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${TYPE_VOICES[t.typeVoice].googleFont}&display=swap`;
    document.head.appendChild(link);
  }
}

// ─── Custom palette swatch control ───
function PaletteSwatch({ value, onChange }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
      {Object.entries(PALETTES).map(([key, p]) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            padding: 10,
            background: value === key ? 'rgba(255,255,255,0.06)' : 'transparent',
            border: value === key ? '1px solid rgba(255,255,255,0.25)' : '1px solid rgba(255,255,255,0.1)',
            borderRadius: 6,
            cursor: 'pointer',
            transition: 'all 0.15s',
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', height: 22, borderRadius: 3, overflow: 'hidden' }}>
            {p.swatch.map((c, i) => (
              <div key={i} style={{ flex: 1, background: c }} />
            ))}
          </div>
          <span style={{
            fontFamily: 'ui-monospace, monospace',
            fontSize: 10,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: value === key ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.55)',
          }}>{p.name}</span>
        </button>
      ))}
    </div>
  );
}

// ─── Main app ───
function SpazioTweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply on mount + any change
  React.useEffect(() => { applyTweaks(t); }, [t.palette, t.typeVoice, t.pace]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Palette" hint="Reshape the mood — warm, cool, minimal, or inverted." />
      <PaletteSwatch value={t.palette} onChange={(v) => setTweak('palette', v)} />

      <TweakSection label="Type voice" hint="The whole typographic personality." />
      <TweakRadio
        label="Voice"
        value={t.typeVoice}
        options={[
          { value: 'editorial',    label: 'Editorial' },
          { value: 'industrial',   label: 'Industrial' },
          { value: 'modern-serif', label: 'Modern serif' },
        ]}
        onChange={(v) => setTweak('typeVoice', v)}
      />

      <TweakSection label="Pace" hint="How dense the page reads — tight to spacious." />
      <TweakRadio
        label="Density"
        value={t.pace}
        options={['tight', 'regular', 'spacious']}
        onChange={(v) => setTweak('pace', v)}
      />
    </TweaksPanel>
  );
}

// Mount
const tweaksRoot = document.getElementById('spazio-tweaks-root');
if (tweaksRoot) {
  const root = ReactDOM.createRoot(tweaksRoot);
  root.render(<SpazioTweaks />);
}
