const quotes = [
  {
    quote: 'The only way to do great work is to love what you do',
    author: 'Steve Jobs',
  },
  {
    quote: 'Innovation distinguishes between a leader and a follower',
    author: 'Steve Jobs',
  },
  {
    quote: 'Your time is limited, so don\'t waste it living someone else\'s life',
    author: 'Steve Jobs',
  },
  {
    quote: 'The future belongs to those who believe in the beauty of their dreams',
    author: 'Eleanor Roosevelt',
  },
  {
    quote: 'Success is not final, failure is not fatal: it is the courage to continue that counts',
    author: 'Winston Churchill',
  },
  {
    quote: 'Be the change that you wish to see in the world',
    author: 'Mahatma Gandhi',
  },
  {
    quote: 'In the middle of difficulty lies opportunity',
    author: 'Albert Einstein',
  },
  {
    quote: 'The only limit to our realization of tomorrow is our doubts of today',
    author: 'Franklin D. Roosevelt',
  },
  {
    quote: 'Darkness cannot drive out darkness; only light can do that. Hate cannot drive out hate; only love can do that',
    author: 'Martin Luther King Jr.',
  },
  {
    quote: 'Believe you can and you\'re halfway there',
    author: 'Theodore Roosevelt',
  },
];

const quoteElement = document.getElementById('quote');
const quoteAuthorElement = document.getElementById('quote-author');
const generateBtn = document.getElementById('generate-btn');

function generateRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  const {quote , author } = randomQuote
  quoteElement.textContent = quote;
  quoteAuthorElement.textContent = author;
}

generateBtn.addEventListener('click', generateRandomQuote);