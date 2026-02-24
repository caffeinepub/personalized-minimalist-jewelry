import { useState, useCallback } from 'react';
import { Info, ChevronDown } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import SizingChartModal from './SizingChartModal';
import {
  validateEngravingText,
  validateMonogram,
  BIRTHSTONES,
  CHAIN_LENGTHS,
} from '../utils/personalizationValidation';
import { ProductCategory } from '../backend';

export interface PersonalizationValues {
  engravingText: string;
  fontChoice: string;
  caseOption: string;
  monogram: [string, string, string];
  birthstoneColor: string;
  chainLength: string;
  giftWrap: boolean;
  giftMessage: string;
  surcharge: number;
}

interface PersonalizationWidgetProps {
  category: ProductCategory;
  options: {
    engravingText: boolean;
    monogram: boolean;
    birthstone: boolean;
    chainLength: boolean;
  };
  onChange: (values: PersonalizationValues) => void;
  values: PersonalizationValues;
}

export default function PersonalizationWidget({ category, options, onChange, values }: PersonalizationWidgetProps) {
  const [engravingError, setEngravingError] = useState('');
  const [monogramError, setMonogramError] = useState('');
  const [sizingChartOpen, setSizingChartOpen] = useState(false);

  const maxEngravingChars = category === ProductCategory.ring ? 10 : 20;

  const handleEngravingChange = useCallback((text: string) => {
    const result = validateEngravingText(text, maxEngravingChars);
    setEngravingError(result.error || '');
    const displayText = values.caseOption === 'uppercase' ? result.cleaned.toUpperCase() : result.cleaned;
    onChange({ ...values, engravingText: displayText });
  }, [values, onChange, maxEngravingChars]);

  const handleCaseToggle = useCallback((caseOpt: string) => {
    const newText = caseOpt === 'uppercase' ? values.engravingText.toUpperCase() : values.engravingText.toLowerCase();
    onChange({ ...values, caseOption: caseOpt, engravingText: newText });
  }, [values, onChange]);

  const handleMonogramChange = useCallback((index: number, char: string) => {
    const newMonogram: [string, string, string] = [...values.monogram] as [string, string, string];
    newMonogram[index] = char.replace(/[^a-zA-Z]/g, '').slice(0, 1).toUpperCase();
    const result = validateMonogram(newMonogram);
    setMonogramError(result.error || '');
    onChange({ ...values, monogram: newMonogram });
  }, [values, onChange]);

  const handleBirthstoneSelect = useCallback((stoneName: string) => {
    const stone = BIRTHSTONES.find(s => s.name === stoneName);
    const surcharge = stone ? stone.surcharge : 0;
    onChange({ ...values, birthstoneColor: stoneName, surcharge });
  }, [values, onChange]);

  const handleChainLengthChange = useCallback((length: string) => {
    onChange({ ...values, chainLength: length });
  }, [values, onChange]);

  const handleGiftWrapToggle = useCallback((checked: boolean) => {
    onChange({ ...values, giftWrap: checked, giftMessage: checked ? values.giftMessage : '' });
  }, [values, onChange]);

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Text Engraving */}
        {options.engravingText && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Label className="font-body text-sm font-medium text-charcoal">
                Engraving Text
              </Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button type="button" aria-label="Engraving info" className="text-muted-foreground hover:text-gold transition-colors">
                    <Info size={14} />
                  </button>
                </TooltipTrigger>
                <TooltipContent className="font-body text-xs max-w-48">
                  Your text will be hand-engraved. Max {maxEngravingChars} characters.
                </TooltipContent>
              </Tooltip>
            </div>

            <div className="relative">
              <label htmlFor="engraving-input" className="sr-only">Engraving text</label>
              <input
                id="engraving-input"
                type="text"
                value={values.engravingText}
                onChange={e => handleEngravingChange(e.target.value)}
                placeholder={`e.g. "Always & Forever"`}
                maxLength={maxEngravingChars}
                className="w-full border border-border-subtle rounded px-3 py-2.5 font-body text-sm text-charcoal placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors bg-warm-white"
                aria-describedby="engraving-count engraving-error"
              />
              <span
                id="engraving-count"
                className={`absolute right-3 top-1/2 -translate-y-1/2 font-body text-xs ${
                  values.engravingText.length >= maxEngravingChars ? 'text-error' : 'text-muted-foreground'
                }`}
              >
                {values.engravingText.length}/{maxEngravingChars}
              </span>
            </div>

            {engravingError && (
              <p id="engraving-error" className="font-body text-xs text-error" role="alert">{engravingError}</p>
            )}

            {/* Font Preview */}
            {values.engravingText && (
              <div className="bg-secondary rounded p-3 text-center">
                <p
                  className={`text-charcoal text-lg ${values.fontChoice === 'serif' ? 'font-heading italic' : 'font-body tracking-widest text-sm'}`}
                >
                  {values.engravingText || 'Preview'}
                </p>
              </div>
            )}

            {/* Font & Case Controls */}
            <div className="flex gap-3 flex-wrap">
              <div className="flex-1 min-w-[140px]">
                <label htmlFor="font-select" className="font-body text-xs text-muted-foreground mb-1 block">Font Style</label>
                <select
                  id="font-select"
                  value={values.fontChoice}
                  onChange={e => onChange({ ...values, fontChoice: e.target.value })}
                  className="w-full border border-border-subtle rounded px-3 py-2 font-body text-sm text-charcoal focus:outline-none focus:border-gold bg-warm-white"
                >
                  <option value="serif">Serif Script</option>
                  <option value="sans">Sans Modern</option>
                </select>
              </div>
              <div className="flex-1 min-w-[140px]">
                <label htmlFor="case-select" className="font-body text-xs text-muted-foreground mb-1 block">Case</label>
                <select
                  id="case-select"
                  value={values.caseOption}
                  onChange={e => handleCaseToggle(e.target.value)}
                  className="w-full border border-border-subtle rounded px-3 py-2 font-body text-sm text-charcoal focus:outline-none focus:border-gold bg-warm-white"
                >
                  <option value="as-typed">As Typed</option>
                  <option value="uppercase">UPPERCASE</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Monogram */}
        {options.monogram && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Label className="font-body text-sm font-medium text-charcoal">Monogram</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button type="button" aria-label="Monogram order info" className="text-muted-foreground hover:text-gold transition-colors">
                    <Info size={14} />
                  </button>
                </TooltipTrigger>
                <TooltipContent className="font-body text-xs max-w-52">
                  Traditional monogram order: Last · First · Middle initial. Example: Smith Jane Ann → SJA
                </TooltipContent>
              </Tooltip>
            </div>

            <div className="flex gap-2 items-center">
              {(['Last', 'First', 'Middle'] as const).map((label, i) => (
                <div key={label} className="flex flex-col items-center gap-1">
                  <label htmlFor={`monogram-${i}`} className="font-body text-[10px] text-muted-foreground uppercase tracking-wide">{label}</label>
                  <input
                    id={`monogram-${i}`}
                    type="text"
                    value={values.monogram[i]}
                    onChange={e => handleMonogramChange(i, e.target.value)}
                    maxLength={1}
                    className="w-12 h-12 text-center border border-border-subtle rounded font-heading text-xl text-charcoal focus:outline-none focus:border-gold bg-warm-white uppercase"
                    aria-label={`${label} initial`}
                  />
                </div>
              ))}
              {values.monogram.some(m => m) && (
                <div className="ml-3 flex flex-col items-center gap-1">
                  <span className="font-body text-[10px] text-muted-foreground uppercase tracking-wide">Preview</span>
                  <div className="w-12 h-12 flex items-center justify-center bg-secondary rounded">
                    <span className="font-heading text-xl text-charcoal italic">
                      {values.monogram.join('')}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {monogramError && (
              <p className="font-body text-xs text-error" role="alert">{monogramError}</p>
            )}
          </div>
        )}

        {/* Birthstone */}
        {options.birthstone && (
          <div className="space-y-3">
            <Label className="font-body text-sm font-medium text-charcoal">Birthstone</Label>
            <div
              className="flex flex-wrap gap-2"
              role="radiogroup"
              aria-label="Select birthstone"
            >
              {BIRTHSTONES.map(stone => (
                <Tooltip key={stone.name}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={values.birthstoneColor === stone.name}
                      aria-label={`${stone.name} — ${stone.month} birthstone, +$${stone.surcharge}`}
                      onClick={() => handleBirthstoneSelect(stone.name)}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleBirthstoneSelect(stone.name);
                        }
                      }}
                      className={`w-8 h-8 rounded-full border-2 transition-all focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 ${
                        values.birthstoneColor === stone.name
                          ? 'border-gold scale-110 shadow-gold'
                          : 'border-transparent hover:border-border-subtle hover:scale-105'
                      }`}
                      style={{ backgroundColor: stone.color }}
                    />
                  </TooltipTrigger>
                  <TooltipContent className="font-body text-xs">
                    <p className="font-medium">{stone.name}</p>
                    <p className="text-muted-foreground">{stone.month} · +${stone.surcharge}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
            {values.birthstoneColor && (
              <p className="font-body text-xs text-gold">
                {values.birthstoneColor} selected · +${BIRTHSTONES.find(s => s.name === values.birthstoneColor)?.surcharge || 0}.00
              </p>
            )}
          </div>
        )}

        {/* Chain Length */}
        {options.chainLength && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="font-body text-sm font-medium text-charcoal">Chain Length</Label>
              <button
                type="button"
                onClick={() => setSizingChartOpen(true)}
                className="font-body text-xs text-gold hover:text-gold-dark underline underline-offset-2 transition-colors"
              >
                See sizing chart
              </button>
            </div>
            <RadioGroup
              value={values.chainLength}
              onValueChange={handleChainLengthChange}
              className="flex flex-wrap gap-2"
              aria-label="Chain length"
            >
              {CHAIN_LENGTHS.map(cl => (
                <div key={cl.value} className="flex items-center">
                  <RadioGroupItem value={cl.value} id={`chain-${cl.value}`} className="sr-only" />
                  <label
                    htmlFor={`chain-${cl.value}`}
                    className={`cursor-pointer border rounded px-3 py-1.5 font-body text-sm transition-all ${
                      values.chainLength === cl.value
                        ? 'border-gold bg-gold/10 text-charcoal font-medium'
                        : 'border-border-subtle text-muted-foreground hover:border-gold/50'
                    }`}
                  >
                    {cl.label}
                  </label>
                </div>
              ))}
            </RadioGroup>
            {values.chainLength && (
              <p className="font-body text-xs text-muted-foreground">
                {CHAIN_LENGTHS.find(cl => cl.value === values.chainLength)?.description}
              </p>
            )}
          </div>
        )}

        {/* Gift Wrap */}
        <div className="space-y-3 pt-2 border-t border-border-subtle">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="gift-wrap-toggle" className="font-body text-sm font-medium text-charcoal cursor-pointer">
                Gift Wrap
              </Label>
              <p className="font-body text-xs text-muted-foreground">Beautiful tissue paper & ribbon</p>
            </div>
            <Switch
              id="gift-wrap-toggle"
              checked={values.giftWrap}
              onCheckedChange={handleGiftWrapToggle}
              aria-label="Add gift wrap"
            />
          </div>

          {values.giftWrap && (
            <div className="animate-slide-in-up">
              <label htmlFor="gift-message" className="font-body text-xs text-muted-foreground mb-1.5 block">
                Gift Message (optional)
              </label>
              <Textarea
                id="gift-message"
                value={values.giftMessage}
                onChange={e => onChange({ ...values, giftMessage: e.target.value })}
                placeholder="Write a personal note — we'll include it with your order"
                maxLength={200}
                rows={3}
                className="font-body text-sm resize-none border-border-subtle focus:border-gold"
              />
              <p className="font-body text-xs text-muted-foreground text-right mt-1">
                {values.giftMessage.length}/200
              </p>
            </div>
          )}
        </div>

        <SizingChartModal isOpen={sizingChartOpen} onClose={() => setSizingChartOpen(false)} />
      </div>
    </TooltipProvider>
  );
}
