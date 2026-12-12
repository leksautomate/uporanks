const openPlans = document.querySelector('#open-plans');
const statusLine = document.querySelector('#status');
const extensionId = 'chndombimogonelcbagfakkmdpciebjc';

openPlans.hidden = false;
openPlans.addEventListener('click', async () => {
  openPlans.disabled = true;
  try {
    const response = await window.chrome?.runtime?.sendMessage?.(extensionId, { type: 'openUpoRanksPlans' });
    statusLine.textContent = response?.opened
      ? 'Plans opened in a new tab. Confirm any billing changes there.'
      : 'Open the UpoRanks extension in Chrome and select Plans, or use the email link below.';
  } catch {
    statusLine.textContent = 'Couldn’t reach UpoRanks in this browser. Open Plans in the extension or use the email link below.';
  } finally {
    openPlans.disabled = false;
  }
});
