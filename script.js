const quotes = [
  "The only way to do great work is to love what qou do, - Steve Jobs",
  "Innovation distinguishes between a leader and follower, - Steve Jobs",
  "Your time limited, so don't waste living someone else's life, - Steve Jobs"
]

const quoteElement = document.getElementById('quote')
const generateBtn = document.getElementById('generate-btn')

function generateRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length)
  console.log('randomIndex', randomIndex)
  const randomQuote = quotes[randomIndex]
  quoteElement.textContent = randomQuote
}

generateBtn.addEventListener('click', generateRandomQuote)

// generateRandomQuote()