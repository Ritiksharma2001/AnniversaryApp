
        // =====================================
        // QUOTES AND IMAGE PATHS
        // =====================================
    
        const quotes = [
    
            {
              text: "Hello my",
              imageLabel: "Add your Little Hearts picture",
              image: "photo/little-hearts.png"
            },
      
            {
              text: "You are my ",
              imageLabel: "Add your Lotte Choco Pie picture",
              image: "photo/choco-pie.png"
            },
      
            {
              text: "My mind goes to _____ when I see you",
              imageLabel: "Add your Crispello picture",
              image: "photo/crispello.png"
            },
      
            {
              text: "You are the ___ of my life",
              imageLabel: "Add your Gems packet picture",
              image: "photo/gems.png"
            },
      
            {
              text: "I wish your life to be as sweet as",
              imageLabel: "Add your Dairy Milk picture",
              image: "photo/dairy_milk.png"
            },
      
            {
              text: "I never want to take a ____ break from our relationship",
              imageLabel: "Add your KitKat picture",
              image: "photo/kitkat.png"
            },
      
            {
              text: "My only ____ is to be with you forever",
              imageLabel: "Add your Dark Fantasy biscuit picture",
              image: "photo/dark-fantasy.png"
            },
      
            {
              text: "You are the ____ of my life",
              imageLabel: "Add your Five Star picture",
              image: "photo/five.png"
            },
      
            {
              text: "You bring freshness to my life like",
              imageLabel: "Add your Center Fresh picture",
              image: "photo/center.png"
            },
      
            {
              text: "Thanks for being the ___ of my life",
              imageLabel: "Add your Perk chocolate picture",
              image: "photo/perks.png"
            },
      
            {
              text: "There are two rare diamonds in this world... and you’re one of them",
              imageLabel: "Add a picture of us together",
              image: "photo/you.gif"
            }
      
          ];
      
      
          // =====================================
          // ELEMENTS
          // =====================================
      
          const card = document.getElementById("quoteCard");
      
          const quoteText = document.getElementById("quoteText");
      
          const imagePlaceholder =
            document.getElementById("imagePlaceholder");
      
          const pageCount = document.getElementById("pageCount");
      
          const prevBtn = document.getElementById("prevBtn");
      
          const nextBtn = document.getElementById("nextBtn");
      
      
          // =====================================
          // STATE
          // =====================================
      
          let currentIndex = 0;
      
          let isAnimating = false;
      
          const FLIP_DURATION = 720;
      
      
          // =====================================
          // DISPLAY QUOTE
          // =====================================
      
          function renderQuote() {
      
            const quote = quotes[currentIndex];
      
            quoteText.textContent = quote.text;
      
            pageCount.textContent =
              `Page ${currentIndex + 1}/${quotes.length}`;
      
      
            // Reset image area
      
            imagePlaceholder.replaceChildren();
      
      
            // Add image if path exists
      
            if (quote.image.trim()) {
      
              const img = document.createElement("img");
      
              img.src = quote.image;
      
              img.alt = quote.imageLabel;
      
              imagePlaceholder.appendChild(img);
      
            } else {
      
              imagePlaceholder.textContent = quote.imageLabel;
      
            }
      
      
            // Button states
      
            prevBtn.disabled = currentIndex === 0;
      
            nextBtn.disabled =
              currentIndex === quotes.length - 1;
      
          }
      
      
          // =====================================
          // PAGE FLIP
          // =====================================
      
          function turnPage(direction) {
      
            // Prevent multiple clicks during animation
      
            if (isAnimating) return;
      
            const nextIndex = currentIndex + direction;
      
      
            // Prevent going outside quote range
      
            if (
              nextIndex < 0 ||
              nextIndex >= quotes.length
            ) {
              return;
            }
      
            isAnimating = true;
      
            card.classList.add("is-flipping");
      
      
            // Change quote at halfway point
      
            setTimeout(() => {
      
              currentIndex = nextIndex;
      
              renderQuote();
      
            }, FLIP_DURATION / 2);
      
      
            // Finish animation
      
            setTimeout(() => {
      
              card.classList.remove("is-flipping");
      
              isAnimating = false;
      
            }, FLIP_DURATION);
      
          }
      
      
          // =====================================
          // BUTTON EVENTS
          // =====================================
      
          prevBtn.addEventListener("click", () => {
      
            turnPage(-1);
      
          });
      
      
          nextBtn.addEventListener("click", () => {
      
            turnPage(1);
      
          });
      
      
          // =====================================
          // CLICK CARD TO GO NEXT
          // =====================================
      
          card.addEventListener("click", () => {
      
            turnPage(1);
      
          });
      
      
          // Keyboard support
      
          card.addEventListener("keydown", (event) => {
      
            if (
              event.key === "Enter" ||
              event.key === " "
            ) {
      
              event.preventDefault();
      
              turnPage(1);
      
            }
      
          });
      
      
          // =====================================
          // INITIALIZE
          // =====================================
      
          renderQuote();