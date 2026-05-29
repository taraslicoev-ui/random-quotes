import { handlerQuote } from './src/handlers/quote.js'

const generateBtn = document.getElementById('generate-btn');
generateBtn.addEventListener('click', handlerQuote);