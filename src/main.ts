// Import the SCSS/CSS file for styling the page
import "./style.scss";

// These variables store the **current position** of the bubble (curX, curY)
// and the **target position** where the mouse is (tgX, tgY)
let curX: number = 0;
let curY: number = 0;
let tgX: number = 0;
let tgY: number = 0;

// Wait until the HTML page is fully loaded
document.addEventListener("DOMContentLoaded", (): void => {

  // Select the bubble element from the page
  // The '!' tells TypeScript "I promise this element exists"
  const interBubble: HTMLDivElement =
    document.querySelector<HTMLDivElement>(".interactive")!;

  // Define a function that will move the bubble smoothly
  function move() {

    // Update the current X position
    // It moves the bubble closer to the target X position
    // curX += (tgX - curX) means:
    //   "take the difference between mouse and bubble, and add it to current position"
    curX += (tgX - curX)/20;

    // Update the current Y position similarly
    curY += (tgY - curY)/20;

    // Apply the new position to the bubble
    // transform: translate(x, y) moves the element on screen
    // Math.round is used to avoid sub-pixel values for smoother rendering
    interBubble.style.transform = `translate(${Math.round(
      curX
    )}px, ${Math.round(curY)}px)`;

    // requestAnimationFrame calls the move() function again on the next frame
    // This creates a **smooth, continuous animation**
    requestAnimationFrame(() => {
      move();
    });
  }

  // Listen for mouse movements anywhere on the window
  window.addEventListener("mousemove", (event: MouseEvent): void => {
    // Update the target X and Y positions to the mouse coordinates
    tgX = event.clientX;
    tgY = event.clientY;
  });

  // Start the movement loop
  move();
});


