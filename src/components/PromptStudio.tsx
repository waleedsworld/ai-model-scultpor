import React, { useMemo, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Wand2, Dices, Sparkles, Check, RotateCcw } from 'lucide-react';

// ---------------------------------------------------------------------------
// Prompt Studio
//
// A guided character-prompt builder. The whole product hinges on the quality
// of the description the user feeds the generator, yet the plain form only
// offers a single free-text box. The Studio lets creators assemble a rich,
// well-structured prompt from curated building blocks — archetype, art style,
// distinctive traits, mood and palette — with a live preview of the sentence
// that gets sent to the AI, plus a one-tap "Surprise Me" randomiser.
//
// It is fully self-contained: it emits { name, description, color } back to the
// caller and never talks to the generation API itself, so all existing auth /
// usage-limit checks still run when the user hits Generate.
// ---------------------------------------------------------------------------

export interface PromptDraft {
  name: string;
  description: string;
  color: string;
}

interface PromptStudioProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (draft: PromptDraft) => void;
}

interface Archetype {
  id: string;
  label: string;
  emoji: string;
  phrase: string; // core noun phrase used in the assembled prompt
}

const ARCHETYPES: Archetype[] = [
  { id: 'warrior', label: 'Warrior', emoji: '⚔️', phrase: 'a battle-hardened warrior' },
  { id: 'mage', label: 'Mage', emoji: '🔮', phrase: 'an arcane spellcaster' },
  { id: 'robot', label: 'Robot', emoji: '🤖', phrase: 'a sleek humanoid robot' },
  { id: 'beast', label: 'Beast', emoji: '🐉', phrase: 'a mythical horned beast' },
  { id: 'explorer', label: 'Explorer', emoji: '🧭', phrase: 'a rugged frontier explorer' },
  { id: 'rogue', label: 'Rogue', emoji: '🗡️', phrase: 'a nimble hooded rogue' },
  { id: 'guardian', label: 'Guardian', emoji: '🛡️', phrase: 'a towering armored guardian' },
  { id: 'alien', label: 'Alien', emoji: '👽', phrase: 'an otherworldly alien being' },
  { id: 'knight', label: 'Knight', emoji: '🏰', phrase: 'a noble plate-clad knight' },
  { id: 'ninja', label: 'Ninja', emoji: '🥷', phrase: 'a shadow-clad ninja' },
  { id: 'cyborg', label: 'Cyborg', emoji: '🦾', phrase: 'a half-machine cyborg' },
  { id: 'druid', label: 'Druid', emoji: '🌿', phrase: 'a nature-bound druid' },
];

const STYLES: string[] = [
  'Realistic', 'Anime', 'Low-poly', 'Cyberpunk', 'Steampunk',
  'Fantasy', 'Toon', 'Voxel', 'Painterly', 'Sci-fi',
];

const TRAITS: string[] = [
  'glowing eyes', 'ornate armor', 'a flowing cape', 'mechanical limbs',
  'cosmic energy', 'battle scars', 'intricate tattoos', 'floating runes',
  'crystal accents', 'an energy weapon', 'feathered wings', 'a holographic visor',
  'smoldering embers', 'bioluminescent skin',
];

const MOODS: { id: string; label: string; adjective: string }[] = [
  { id: 'heroic', label: 'Heroic', adjective: 'heroic' },
  { id: 'menacing', label: 'Menacing', adjective: 'menacing' },
  { id: 'serene', label: 'Serene', adjective: 'serene' },
  { id: 'mysterious', label: 'Mysterious', adjective: 'mysterious' },
  { id: 'playful', label: 'Playful', adjective: 'playful' },
  { id: 'regal', label: 'Regal', adjective: 'regal' },
];

// The generator's colour param accepts these five values; keep swatches in sync.
const COLORS: { value: string; label: string; hex: string }[] = [
  { value: 'blue', label: 'Blue', hex: '#3b82f6' },
  { value: 'red', label: 'Red', hex: '#ef4444' },
  { value: 'green', label: 'Green', hex: '#22c55e' },
  { value: 'purple', label: 'Purple', hex: '#a855f7' },
  { value: 'orange', label: 'Orange', hex: '#f97316' },
];

// Name-generator building blocks for the dice roll.
const NAME_PREFIX = ['Vex', 'Kael', 'Zara', 'Ryn', 'Thorne', 'Nyx', 'Orin', 'Sable', 'Drex', 'Lume'];
const NAME_SUFFIX = ['the Bold', 'Ironheart', 'Stormborn', 'Nightfall', 'the Ember', 'Vale', 'the Swift', 'Ashwood', 'Starcaller', 'the Grim'];

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const pickMany = <T,>(arr: T[], count: number): T[] => {
  const pool = [...arr];
  const out: T[] = [];
  for (let i = 0; i < count && pool.length; i++) {
    out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  }
  return out;
};

// Turn ["a", "b", "c"] into "a, b and c".
const joinNatural = (items: string[]): string => {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
};

const PromptStudio: React.FC<PromptStudioProps> = ({ open, onOpenChange, onApply }) => {
  const [name, setName] = useState('');
  const [archetype, setArchetype] = useState<string>('warrior');
  const [style, setStyle] = useState<string>('Fantasy');
  const [traits, setTraits] = useState<string[]>(['glowing eyes', 'ornate armor']);
  const [mood, setMood] = useState<string>('heroic');
  const [color, setColor] = useState<string>('blue');

  const toggleTrait = (trait: string) => {
    setTraits((prev) =>
      prev.includes(trait)
        ? prev.filter((t) => t !== trait)
        : prev.length >= 5
          ? prev // cap at 5 to keep prompts focused
          : [...prev, trait]
    );
  };

  // Assemble the live natural-language prompt from the current selections.
  const description = useMemo(() => {
    const arch = ARCHETYPES.find((a) => a.id === archetype) ?? ARCHETYPES[0];
    const moodAdj = MOODS.find((m) => m.id === mood)?.adjective ?? 'heroic';
    const colorLabel = COLORS.find((c) => c.value === color)?.label.toLowerCase() ?? 'blue';

    // Archetype phrases carry their own leading article ("a"/"an"); drop it so
    // the mood adjective slots in cleanly, then pick the right article for the
    // adjective ("a heroic…" vs "an eerie…").
    const bareArch = arch.phrase.replace(/^an?\s+/i, '');
    const moodArticle = /^[aeiou]/i.test(moodAdj) ? 'An' : 'A';
    const colorArticle = /^[aeiou]/i.test(colorLabel) ? 'An' : 'A';

    let sentence = `${moodArticle} ${moodAdj} ${bareArch}, rendered in a ${style.toLowerCase()} art style`;
    if (traits.length > 0) {
      sentence += `, featuring ${joinNatural(traits)}`;
    }
    sentence += `. ${colorArticle} ${colorLabel} colour palette dominates, with cinematic lighting and fine detail.`;
    return sentence;
  }, [archetype, style, traits, mood, color]);

  const charCount = description.length;

  const surprise = () => {
    setName(`${pick(NAME_PREFIX)} ${pick(NAME_SUFFIX)}`);
    setArchetype(pick(ARCHETYPES).id);
    setStyle(pick(STYLES));
    setTraits(pickMany(TRAITS, 2 + Math.floor(Math.random() * 3)));
    setMood(pick(MOODS).id);
    setColor(pick(COLORS).value);
  };

  const reset = () => {
    setName('');
    setArchetype('warrior');
    setStyle('Fantasy');
    setTraits(['glowing eyes', 'ornate armor']);
    setMood('heroic');
    setColor('blue');
  };

  const rollName = () => setName(`${pick(NAME_PREFIX)} ${pick(NAME_SUFFIX)}`);

  const apply = () => {
    onApply({
      name: name.trim() || `${pick(NAME_PREFIX)} ${pick(NAME_SUFFIX)}`,
      description,
      color,
    });
    onOpenChange(false);
  };

  const chipBase =
    'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer select-none';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col p-0 gap-0">
        <DialogHeader className="p-6 pb-4 border-b border-border/60">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Wand2 className="h-5 w-5 text-primary" />
            Prompt Studio
          </DialogTitle>
          <DialogDescription>
            Compose a richer character prompt from curated building blocks. Better prompts make better models.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Name */}
            <section>
              <label htmlFor="studio-name" className="block text-sm font-medium mb-2">Character Name</label>
              <div className="flex gap-2">
                <Input
                  id="studio-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name your character (or roll the dice)…"
                  className="input-focus-ring"
                />
                <Button type="button" variant="outline" className="glass-button shrink-0" onClick={rollName} title="Roll a random name">
                  <Dices className="h-4 w-4" />
                </Button>
              </div>
            </section>

            {/* Archetype */}
            <section>
              <h3 className="text-sm font-medium mb-2">Archetype</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {ARCHETYPES.map((a) => {
                  const active = a.id === archetype;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setArchetype(a.id)}
                      className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-xs font-medium transition-all ${
                        active
                          ? 'border-primary bg-primary/10 ring-2 ring-primary/40 text-foreground'
                          : 'border-border/60 hover:border-primary/40 hover:bg-secondary/40 text-muted-foreground'
                      }`}
                    >
                      <span className="text-lg leading-none">{a.emoji}</span>
                      {a.label}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Art style */}
            <section>
              <h3 className="text-sm font-medium mb-2">Art Style</h3>
              <div className="flex flex-wrap gap-2">
                {STYLES.map((s) => {
                  const active = s === style;
                  return (
                    <span
                      key={s}
                      role="button"
                      tabIndex={0}
                      onClick={() => setStyle(s)}
                      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setStyle(s)}
                      className={`${chipBase} ${
                        active
                          ? 'bg-primary text-white border-primary'
                          : 'bg-transparent border-border/60 text-muted-foreground hover:border-primary/40'
                      }`}
                    >
                      {s}
                    </span>
                  );
                })}
              </div>
            </section>

            {/* Traits */}
            <section>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium">Distinctive Traits</h3>
                <span className="text-xs text-muted-foreground">{traits.length}/5 selected</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {TRAITS.map((t) => {
                  const active = traits.includes(t);
                  return (
                    <span
                      key={t}
                      role="button"
                      tabIndex={0}
                      onClick={() => toggleTrait(t)}
                      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && toggleTrait(t)}
                      className={`${chipBase} inline-flex items-center gap-1 ${
                        active
                          ? 'bg-primary/15 border-primary text-foreground'
                          : 'bg-transparent border-border/60 text-muted-foreground hover:border-primary/40'
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                      {t}
                    </span>
                  );
                })}
              </div>
            </section>

            {/* Mood + Palette */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <section>
                <h3 className="text-sm font-medium mb-2">Mood</h3>
                <div className="flex flex-wrap gap-2">
                  {MOODS.map((m) => {
                    const active = m.id === mood;
                    return (
                      <span
                        key={m.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setMood(m.id)}
                        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setMood(m.id)}
                        className={`${chipBase} ${
                          active
                            ? 'bg-primary text-white border-primary'
                            : 'bg-transparent border-border/60 text-muted-foreground hover:border-primary/40'
                        }`}
                      >
                        {m.label}
                      </span>
                    );
                  })}
                </div>
              </section>

              <section>
                <h3 className="text-sm font-medium mb-2">Primary Color</h3>
                <div className="flex flex-wrap gap-3 items-center">
                  {COLORS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setColor(c.value)}
                      title={c.label}
                      aria-label={c.label}
                      className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                        color === c.value ? 'border-white ring-2 ring-primary scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </section>
            </div>

            {/* Live preview */}
            <section>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Assembled Prompt
                </h3>
                <span className="text-xs text-muted-foreground">{charCount} characters</span>
              </div>
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm leading-relaxed">
                {description}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                This is the exact description that will be sent to the generator when you Generate.
              </p>
            </section>
          </div>
        </ScrollArea>

        <DialogFooter className="flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2 p-6 pt-4 border-t border-border/60">
          <div className="flex gap-2">
            <Button type="button" variant="outline" className="glass-button" onClick={surprise}>
              <Dices className="h-4 w-4 mr-2" />
              Surprise Me
            </Button>
            <Button type="button" variant="ghost" onClick={reset} title="Reset to defaults">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          </div>
          <Button type="button" className="bg-primary text-white hover:bg-primary/90" onClick={apply}>
            <Check className="h-4 w-4 mr-2" />
            Use this prompt
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PromptStudio;
