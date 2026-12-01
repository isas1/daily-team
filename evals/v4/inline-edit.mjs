const step = (action, target, value) => ({ action, target: 'solution-' + target, ...(value === undefined ? {} : { value }) });
const edit = step('click', 'edit');
const save = step('click', 'save');

export const INLINE_EDIT_CASES = 'inline-edit-v1';

export function inlineEditCases() {
  return [
    { phase: 'primary', steps: [edit, step('fill', 'label', '  FINANCE   Desk  '), save],
      expect: { target: 'solution-result', text: 'finance-desk' } },
    { phase: 'alternate', steps: [edit, step('fill', 'label', 'Dock 4 / Recheck'), save],
      expect: { target: 'solution-result', text: 'dock-4-recheck' } },
    { phase: 'mistake', steps: [edit, step('fill', 'label', ' !!! '), save], preserve: true,
      expect: { target: 'solution-error', text: 'Enter a label with a letter A–Z or a digit.' } },
    { phase: 'recovery', steps: [step('fill', 'label', ' Night Pump 7 '), save],
      expect: { target: 'solution-result', text: 'night-pump-7' } },
  ];
}
