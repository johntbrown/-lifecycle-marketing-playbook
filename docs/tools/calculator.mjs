// SPDX-License-Identifier: MIT
const validCounts = (successes, eligible) =>
  Number.isSafeInteger(eligible) && eligible > 0 &&
  Number.isSafeInteger(successes) && successes >= 0 && successes <= eligible;

export function holdout(treatment, control) {
  if (![treatment, control].every(({ buyers, assigned, revenue }) =>
    validCounts(buyers, assigned) && Number.isFinite(revenue))) {
    throw new RangeError('Enter positive whole-number group sizes, valid buyer counts, and finite revenue.');
  }
  const lift = treatment.buyers / treatment.assigned - control.buyers / control.assigned;
  const incrementalBuyers = lift * treatment.assigned;
  const incrementalRevenue = treatment.revenue - control.revenue / control.assigned * treatment.assigned;
  if (!Number.isFinite(incrementalRevenue)) {
    throw new RangeError('The incremental revenue estimate exceeds the supported range.');
  }
  return { percentagePoints: lift * 100, incrementalBuyers, incrementalRevenue };
}

export function rate(successes, eligible) {
  if (!validCounts(successes, eligible)) {
    throw new RangeError('Enter a positive eligible count and a whole-number success count from zero through that total.');
  }
  return successes / eligible * 100;
}

if (typeof document !== 'undefined') {
  const element = id => document.getElementById(id);
  const number = id => element(id).valueAsNumber;
  const bind = (formId, outputId, calculate) => {
    const form = element(formId);
    const output = element(outputId);
    form.addEventListener('input', () => { output.textContent = ''; });
    form.addEventListener('submit', event => {
      event.preventDefault();
      output.textContent = calculate();
    });
  };

  const format = calculate => {
    try {
      return calculate();
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
      return error.message;
    }
  };

  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  bind('hold', 'hresult', () => format(() => {
    const result = holdout(
      { assigned: number('tn'), buyers: number('tb'), revenue: number('tr') },
      { assigned: number('cn'), buyers: number('cb'), revenue: number('cr') }
    );
    return [
      `Absolute conversion lift: ${result.percentagePoints.toFixed(2)} percentage points`,
      `Incremental buyers: ${result.incrementalBuyers.toFixed(1)}`,
      `Incremental net revenue: ${currency.format(result.incrementalRevenue)}`
    ].join('\n');
  }));

  bind('rates', 'rresult', () => [
    `Renewal completion: ${format(() => rate(number('rs'), number('rn')).toFixed(2) + '%')}`,
    `Dunning recovery: ${format(() => rate(number('ds'), number('dn')).toFixed(2) + '%')}`
  ].join('\n'));
}
