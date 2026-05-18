// home-tweaks.jsx — Tweaks panel for giovedì band site

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#c8281c",
  "displayFont": "anton",
  "noise": true,
  "bw": true
}/*EDITMODE-END*/;

const accentMap = {
  "#c8281c": "red",
  "#56d96a": "green",
  "#e8c945": "yellow",
  "#0e0e0e": "ink"
};

function HomeTweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    document.body.setAttribute('data-accent', accentMap[t.accent] || 'red');
    document.documentElement.style.setProperty('--accent', t.accent);
  }, [t.accent]);

  React.useEffect(() => {
    document.body.setAttribute('data-display', t.displayFont);
    // Add Bebas/Oswald via Google Fonts link if needed
    if (t.displayFont === 'bebas' || t.displayFont === 'oswald') {
      const id = 'gf-' + t.displayFont;
      if (!document.getElementById(id)) {
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href = t.displayFont === 'bebas'
          ? 'https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap'
          : 'https://fonts.googleapis.com/css2?family=Oswald:wght@400;700&display=swap';
        document.head.appendChild(link);
      }
    }
  }, [t.displayFont]);

  React.useEffect(() => {
    document.body.classList.toggle('no-noise', !t.noise);
    document.body.classList.toggle('all-color', !t.bw);
    // Toggle B&W on hero
    const hero = document.querySelector('.hero__img');
    if (hero) hero.style.filter = t.bw
      ? 'grayscale(1) contrast(1.1) brightness(0.85)'
      : 'contrast(1.05) brightness(0.85)';
    document.querySelectorAll('.strip__cell').forEach(el => {
      el.style.filter = t.bw ? 'grayscale(1)' : 'none';
    });
  }, [t.noise, t.bw]);

  return (
    <TweaksPanel title="Tweaks — giovedì">
      <TweakSection label="Palette" />
      <TweakColor
        label="Accento"
        value={t.accent}
        options={["#c8281c", "#56d96a", "#e8c945", "#0e0e0e"]}
        onChange={(v) => setTweak('accent', v)}
      />

      <TweakSection label="Tipografia" />
      <TweakRadio
        label="Display font"
        value={t.displayFont}
        options={["anton", "bebas", "oswald"]}
        onChange={(v) => setTweak('displayFont', v)}
      />

      <TweakSection label="Visual" />
      <TweakToggle
        label="Sticker & rumore"
        value={t.noise}
        onChange={(v) => setTweak('noise', v)}
      />
      <TweakToggle
        label="Foto in B&N"
        value={t.bw}
        onChange={(v) => setTweak('bw', v)}
      />

      <TweakSection label="Layout home" />
      <TweakButton
        label="Vedi 3 varianti home →"
        onClick={() => { window.location.href = 'Varianti Home.html'; }}
      />
    </TweaksPanel>
  );
}

const root = document.createElement('div');
document.body.appendChild(root);
ReactDOM.createRoot(root).render(<HomeTweaks />);
