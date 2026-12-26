// The English page uses a browser-accessible API and can still work offline.
const apiUrl = "https://dummyjson.com/quotes/random";
const generateButton = document.getElementById("generate-btn");
const fallbackQuotes = [
  "A small first draft gives tomorrow something to improve.",
  "Make the next step small enough to take today.",
  "A careful question can save a week of guessing.",
];
let nextFallback = Math.floor(Math.random() * fallbackQuotes.length);

async function getQuote() {
  generateButton.disabled = true;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(apiUrl, { signal: controller.signal });
    if (!response.ok) throw new Error(`Quote request failed (${response.status})`);

    const { quote, author } = await response.json();
    if (
      typeof quote !== "string" || !quote.trim() ||
      typeof author !== "string" || !author.trim()
    ) {
      throw new Error("Incomplete quote response");
    }
    displayQuote(quote.trim(), author.trim());
  } catch {
    displayQuote(fallbackQuotes[nextFallback], "Quotify");
    nextFallback = (nextFallback + 1) % fallbackQuotes.length;
  } finally {
    clearTimeout(timeout);
    generateButton.disabled = false;
  }
}

// Function to display the quote
function displayQuote(quote, author) {
  const quoteElement = document.querySelector(".quote");
  const authorElement = document.querySelector(".author");
  quoteElement.textContent = `"${quote}"`;
  authorElement.textContent = `—${author}`;
}

// Add event listener to generate button
generateButton.addEventListener("click", getQuote);

// Fetch a quote on page load
getQuote();

// Copy Quote

const quote = document.querySelector(".quote");
const CopyBtn = document.getElementById("copy-btn");
const author = document.querySelector(".author");
const alertBox = document.getElementById("alert-box");
const alertMessage = document.getElementById("alert-message");

CopyBtn.addEventListener("click", async () => {
  try {
    const quoteText = `${quote.textContent} ${author.textContent}`;
    await navigator.clipboard.writeText(quoteText);
    alertBox.classList.remove("hidden");
    setTimeout(() => {
      alertBox.classList.add("hidden");
    }, 2000);
  } catch (error) {
    console.error("Error copying quote:", error);
  }
});

// Share

const shareBtn = document.getElementById("share-btn");

shareBtn.addEventListener("click", async () => {
  try {
    const quoteText = `${quote.textContent} ${author.textContent}`;
    const shareData = {
      title: "Inspirational Quote",
      text: quoteText,
      url: window.location.href, // optional
    };

    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      console.error("Web Share API not supported");
    }
  } catch (error) {
    console.error("Error sharing quote:", error);
  }
});

// Get the theme toggle button
const themeToggle = document.getElementById("theme-toggle");

// Add an event listener to the button
themeToggle.addEventListener("click", () => {
  // Toggle the dark theme class on the body element
  document.body.classList.toggle("light-theme");
});
