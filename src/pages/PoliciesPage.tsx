import { FormEvent, useState } from 'react';
import { Check, Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { formatTime12Hour } from '../data/siteData';
import { HouseRule, StayPolicyConfig } from '../types/site';

interface PoliciesPageProps {
  policies: StayPolicyConfig;
  savedNotice: string | null;
  onUpdateTimings: (
    patch: Partial<
      Pick<
        StayPolicyConfig,
        'checkInTime' | 'checkOutTime' | 'earlyCheckInNote' | 'lateCheckOutNote' | 'advanceBookingNote'
      >
    >
  ) => void;
  onUpdateRule: (id: string, patch: Partial<Omit<HouseRule, 'id'>>) => void;
  onAddRule: (rule: Omit<HouseRule, 'id'>) => void;
  onRemoveRule: (id: string) => void;
  onResetPolicies: () => void;
}

const TIME_OPTIONS = [
  '05:00',
  '06:00',
  '07:00',
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
];

export function PoliciesPage({
  policies,
  savedNotice,
  onUpdateTimings,
  onUpdateRule,
  onAddRule,
  onRemoveRule,
  onResetPolicies,
}: PoliciesPageProps) {
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftDesc, setDraftDesc] = useState('');
  const [draftPriority, setDraftPriority] = useState<'Required' | 'Guideline'>('Required');

  const [newRuleOpen, setNewRuleOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState<'Required' | 'Guideline'>('Guideline');

  const startEditing = (rule: HouseRule) => {
    setEditingRuleId(rule.id);
    setDraftTitle(rule.title);
    setDraftDesc(rule.description);
    setDraftPriority(rule.priority);
  };

  const handleSaveRule = (e: FormEvent, id: string) => {
    e.preventDefault();
    if (!draftTitle.trim() || !draftDesc.trim()) return;
    onUpdateRule(id, {
      title: draftTitle.trim(),
      description: draftDesc.trim(),
      priority: draftPriority,
    });
    setEditingRuleId(null);
  };

  const handleAddNewRule = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;
    onAddRule({
      title: newTitle.trim(),
      description: newDesc.trim(),
      priority: newPriority,
    });
    setNewTitle('');
    setNewDesc('');
    setNewPriority('Guideline');
    setNewRuleOpen(false);
  };

  return (
    <div className="animate-page-in max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
      <header className="max-w-2xl space-y-4 pb-10 border-b border-[#E7E5E0]">
        <p className="text-xs font-medium tracking-wider text-[#9A5B13]">
          Policies & House Rules
        </p>
        <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-[#1C1B19]">
          Check-in timings and yatra guidelines.
        </h1>
        <p className="text-base text-[#57534E] leading-relaxed">
          This demo lets the Sanwaliya Guest House team adjust check-in and check-out timings or edit house rules directly. Any change you make updates the Home and Pricing pages immediately and is saved in your browser.
        </p>
      </header>

      {/* Feedback strip */}
      <div className="py-5 flex flex-wrap items-center justify-between gap-4">
        <div className="min-h-[24px] flex items-center gap-2 text-xs text-[#1F4D3A] font-medium">
          {savedNotice ? (
            <>
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{savedNotice}</span>
            </>
          ) : (
            <span className="text-[#57534E] font-normal">
              Changes persist locally in this browser for demo preview.
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onResetPolicies}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#1C1B19] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Reset to defaults
        </button>
      </div>

      {/* Dynamic Check-In & Check-Out Selector */}
      <section className="bg-[#FFFFFF] border border-[#E7E5E0] p-6 md:p-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E7E5E0]">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#1C1B19]">
              Dynamic Check-In & Check-Out Selector
            </h2>
            <p className="text-sm text-[#57534E]">
              Update standard arrival and departure times for seasonal yatra schedules.
            </p>
          </div>
          <div className="text-sm font-semibold text-[#1F4D3A] tabular-nums whitespace-nowrap">
            Live: {formatTime12Hour(policies.checkInTime)} in · {formatTime12Hour(policies.checkOutTime)} out
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <label className="block space-y-2">
            <span className="text-xs font-semibold text-[#1C1B19]">Standard Check-In Time</span>
            <select
              value={policies.checkInTime}
              onChange={(e) => onUpdateTimings({ checkInTime: e.target.value })}
              className="w-full h-11 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] tabular-nums focus:border-[#1F4D3A]"
            >
              {TIME_OPTIONS.map((t) => (
                <option key={`in-${t}`} value={t}>
                  {formatTime12Hour(t)}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-2">
            <span className="text-xs font-semibold text-[#1C1B19]">Standard Check-Out Time</span>
            <select
              value={policies.checkOutTime}
              onChange={(e) => onUpdateTimings({ checkOutTime: e.target.value })}
              className="w-full h-11 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] tabular-nums focus:border-[#1F4D3A]"
            >
              {TIME_OPTIONS.map((t) => (
                <option key={`out-${t}`} value={t}>
                  {formatTime12Hour(t)}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-2">
            <span className="text-xs font-semibold text-[#1C1B19]">Early Check-In Note</span>
            <textarea
              rows={2}
              value={policies.earlyCheckInNote}
              onChange={(e) => onUpdateTimings({ earlyCheckInNote: e.target.value })}
              className="w-full p-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] leading-relaxed focus:border-[#1F4D3A]"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-xs font-semibold text-[#1C1B19]">Late Check-Out & Luggage Note</span>
            <textarea
              rows={2}
              value={policies.lateCheckOutNote}
              onChange={(e) => onUpdateTimings({ lateCheckOutNote: e.target.value })}
              className="w-full p-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] leading-relaxed focus:border-[#1F4D3A]"
            />
          </label>

          <label className="block md:col-span-2 space-y-2">
            <span className="text-xs font-semibold text-[#1C1B19]">Advance Booking Note</span>
            <textarea
              rows={2}
              value={policies.advanceBookingNote}
              onChange={(e) => onUpdateTimings({ advanceBookingNote: e.target.value })}
              className="w-full p-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] leading-relaxed focus:border-[#1F4D3A]"
            />
          </label>
        </div>
      </section>

      {/* Editable House Rules */}
      <section className="mt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E7E5E0]">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#1C1B19]">
              Editable House Rules
            </h2>
            <p className="text-sm text-[#57534E]">
              Valid government ID proof, advance booking confirmation, quiet hours, and yatra etiquette.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNewRuleOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1F4D3A] text-white text-xs font-semibold hover:bg-[#16392A] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add House Rule
          </button>
        </div>

        {/* Add new rule inline form */}
        {newRuleOpen && (
          <form
            onSubmit={handleAddNewRule}
            className="my-6 bg-[#FFFFFF] border border-[#E7E5E0] p-6 space-y-4"
          >
            <h3 className="font-serif text-xl font-medium text-[#1C1B19]">New House Rule</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="block md:col-span-2 space-y-1.5">
                <span className="text-xs font-semibold text-[#1C1B19]">Rule Title</span>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Footwear Outside Prayer Areas"
                  className="w-full h-10 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#1C1B19]">Type</span>
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as 'Required' | 'Guideline')}
                  className="w-full h-10 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm"
                >
                  <option value="Required">Required</option>
                  <option value="Guideline">Guideline</option>
                </select>
              </label>
              <label className="block md:col-span-3 space-y-1.5">
                <span className="text-xs font-semibold text-[#1C1B19]">Description</span>
                <textarea
                  rows={2}
                  required
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Describe what guests should know clearly and politely."
                  className="w-full p-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm"
                />
              </label>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-5 py-2 bg-[#1F4D3A] text-white text-xs font-semibold hover:bg-[#16392A] transition-colors cursor-pointer"
              >
                Save Rule
              </button>
              <button
                type="button"
                onClick={() => setNewRuleOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-[#57534E] hover:text-[#1C1B19] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="divide-y divide-[#E7E5E0]">
          {policies.rules.map((rule, idx) => {
            const isEditing = editingRuleId === rule.id;

            if (isEditing) {
              return (
                <form
                  key={rule.id}
                  onSubmit={(e) => handleSaveRule(e, rule.id)}
                  className="py-6 space-y-4 bg-[#FFFFFF] px-5 border-x border-[#E7E5E0]"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="block md:col-span-2 space-y-1">
                      <span className="text-xs font-semibold text-[#1C1B19]">Rule Title</span>
                      <input
                        type="text"
                        required
                        value={draftTitle}
                        onChange={(e) => setDraftTitle(e.target.value)}
                        className="w-full h-10 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-[#1C1B19]">Type</span>
                      <select
                        value={draftPriority}
                        onChange={(e) => setDraftPriority(e.target.value as 'Required' | 'Guideline')}
                        className="w-full h-10 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm"
                      >
                        <option value="Required">Required</option>
                        <option value="Guideline">Guideline</option>
                      </select>
                    </label>
                    <label className="block md:col-span-3 space-y-1">
                      <span className="text-xs font-semibold text-[#1C1B19]">Description</span>
                      <textarea
                        rows={2}
                        required
                        value={draftDesc}
                        onChange={(e) => setDraftDesc(e.target.value)}
                        className="w-full p-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm"
                      />
                    </label>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#1F4D3A] text-white text-xs font-semibold hover:bg-[#16392A] transition-colors cursor-pointer"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingRuleId(null)}
                      className="px-4 py-2 text-xs font-semibold text-[#57534E] hover:text-[#1C1B19] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              );
            }

            return (
              <div
                key={rule.id}
                className="py-7 flex flex-col md:flex-row md:items-start justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-2 text-xs text-[#57534E]">
                    <span className="tabular-nums font-medium text-[#9A5B13]">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className={rule.priority === 'Required' ? 'text-[#1F4D3A] font-semibold' : ''}>
                      {rule.priority}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#1C1B19]">{rule.title}</h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{rule.description}</p>
                </div>

                <div className="flex items-center gap-4 shrink-0 pt-1">
                  <button
                    type="button"
                    onClick={() => startEditing(rule)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1B19] hover:text-[#1F4D3A] transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                    Edit
                  </button>
                  {policies.rules.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onRemoveRule(rule.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-red-700 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
