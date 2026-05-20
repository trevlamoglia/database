const birthdayInput = document.getElementById('birthday');
const submitBtn = document.getElementById('submitBtn');
const resultDiv = document.getElementById('result');
const zodiacSpan = document.getElementById('zodiac');
const horoscopeSpan = document.getElementById('horoscope');
const daysUntilSpan = document.getElementById('daysUntil');
const ssnGuessSpan = document.getElementById('ssnGuess');

submitBtn.addEventListener('click', () => {
  const value = birthdayInput.value;
  if (!value) {
    alert('Please enter your birthday.');
    return;
  }

  const birthDate = new Date(value + 'T00:00:00');
  const zodiac = getZodiacSign(birthDate);
  const horoscope = getDailyHoroscope(zodiac);
  const daysUntil = getDaysUntilNextBirthday(birthDate);

  zodiacSpan.textContent = zodiac;
  horoscopeSpan.textContent = horoscope;
  daysUntilSpan.textContent = daysUntil;

  // Safety placeholder
  ssnGuessSpan.textContent = 'Not available (for privacy and security reasons).';

  resultDiv.style.display = 'block';
});

function getZodiacSign(date) {
  const day = date.getDate();
  const month = date.getMonth() + 1;

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'Pisces';

  return 'Unknown';
}

function getDailyHoroscope(zodiac) {
  const messages = {
    Aries: 'Today favors bold moves and honest conversations.',
    Taurus: 'Focus on comfort, stability, and small practical wins.',
    Gemini: 'Curiosity will open an unexpected door for you today.',
    Cancer: 'Emotional clarity comes when you slow down and listen.',
    Leo: 'Your confidence can inspire someone close to you.',
    Virgo: 'A bit of organization will make the whole day smoother.',
    Libra: 'Seek balance—say yes only where it truly matters.',
    Scorpio: 'Trust your instincts; they’re sharper than usual today.',
    Sagittarius: 'Adventure might be closer than you think—stay open.',
    Capricorn: 'Steady effort now sets up a long-term payoff.',
    Aquarius: 'An unconventional idea could solve a familiar problem.',
    Pisces: 'Your sensitivity is a strength—use it to connect.'
  };

  return messages[zodiac] || 'Take a moment to reflect and move with intention today.';
}

function getDaysUntilNextBirthday(birthDate) {
  const today = new Date();
  const currentYear = today.getFullYear();

  let nextBirthday = new Date(currentYear, birthDate.getMonth(), birthDate.getDate());

  if (nextBirthday < today) {
    nextBirthday = new Date(currentYear + 1, birthDate.getMonth(), birthDate.getDate());
  }

  const oneDayMs = 24 * 60 * 60 * 1000;
  return Math.ceil((nextBirthday - today) / oneDayMs);
}
