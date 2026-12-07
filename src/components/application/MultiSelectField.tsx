import { Check, Plus, X } from 'lucide-react';
import { useId, useState } from 'react';
import { cx } from '../../utils/cx';
import { FieldError } from './FieldError';

interface MultiSelectFieldProps {
  legend: string;
  hint?: string;
  options: readonly string[];
  selectedOptions: string[];
  customItems: string[];
  onToggleOption: (option: string) => void;
  onAddCustom: (item: string) => void;
  onRemoveCustom: (item: string) => void;
  customPlaceholder: string;
  customAddLabel: string;
  disabled?: boolean;
  noExperienceOption?: {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
  };
  error?: string;
}

export function MultiSelectField({
  legend,
  hint,
  options,
  selectedOptions,
  customItems,
  onToggleOption,
  onAddCustom,
  onRemoveCustom,
  customPlaceholder,
  customAddLabel,
  disabled = false,
  noExperienceOption,
  error,
}: MultiSelectFieldProps) {
  const [customDraft, setCustomDraft] = useState('');
  const baseId = useId();
  const errorId = `${baseId}-error`;
  const hintId = `${baseId}-hint`;

  const handleAdd = () => {
    const trimmed = customDraft.trim();
    if (!trimmed || trimmed.length > 80) return;

    const alreadyInSuggested = options.find(
      opt => opt.toLowerCase() === trimmed.toLowerCase(),
    );
    if (alreadyInSuggested) {
      if (!selectedOptions.includes(alreadyInSuggested)) {
        onToggleOption(alreadyInSuggested);
      }
      setCustomDraft('');
      return;
    }

    const alreadyInCustom = customItems.some(
      item => item.toLowerCase() === trimmed.toLowerCase(),
    );
    if (!alreadyInCustom) {
      onAddCustom(trimmed);
    }
    setCustomDraft('');
  };

  return (
    <fieldset
      className="ap-fieldset"
      aria-describedby={cx(hint && hintId, error && errorId) || undefined}
    >
      <legend className="ap-label">{legend}</legend>
      {hint && (
        <p id={hintId} className="ap-hint">
          {hint}
        </p>
      )}

      <div className="ap-chip-grid">
        {options.map(option => {
          const isChecked = !disabled && selectedOptions.includes(option);
          return (
            <label
              key={option}
              className={cx(
                'ap-chip',
                isChecked && 'ap-chip--selected',
                disabled && 'ap-chip--disabled',
              )}
            >
              <input
                type="checkbox"
                checked={isChecked}
                disabled={disabled}
                onChange={() => onToggleOption(option)}
              />
              {isChecked ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
              <span>{option}</span>
            </label>
          );
        })}
      </div>

      {customItems.length > 0 && !disabled && (
        <div className="ap-custom-tags" aria-label={`Added custom items for ${legend}`}>
          {customItems.map(item => (
            <span key={item} className="ap-custom-tag">
              <span>{item}</span>
              <button
                type="button"
                aria-label={`Remove ${item}`}
                onClick={() => onRemoveCustom(item)}
              >
                <X size={13} aria-hidden="true" />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="ap-custom-add">
        <input
          type="text"
          value={customDraft}
          disabled={disabled}
          maxLength={80}
          placeholder={customPlaceholder}
          aria-label={customPlaceholder}
          className="ap-custom-add__input"
          onChange={event => setCustomDraft(event.target.value)}
          onKeyDown={event => {
            if (event.key === 'Enter') {
              event.preventDefault();
              handleAdd();
            }
          }}
        />
        <button
          type="button"
          className="ap-custom-add__btn"
          disabled={disabled || customDraft.trim().length === 0}
          onClick={handleAdd}
        >
          {customAddLabel}
        </button>
      </div>

      {noExperienceOption && (
        <label className="ap-no-tools-toggle">
          <input
            type="checkbox"
            checked={noExperienceOption.checked}
            onChange={event => noExperienceOption.onChange(event.target.checked)}
          />
          <span>{noExperienceOption.label}</span>
        </label>
      )}

      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

