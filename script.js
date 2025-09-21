// Wait for the DOM content to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

  // Select the color box and the change color button by their IDs
  const colorBox = document.getElementById('color-box');
  const changeColorButton = document.getElementById('change-color-button');

  /**
   * Generates a random hexadecimal color code.
   * @returns {string} A random color in hex format (e.g., '#A3F2B7').
   */
  function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // Add a click event listener to the button
  changeColorButton.addEventListener('click', () => {
    // Get a random color
    const newColor = getRandomColor();
    
    // Change the background color of the color box
    colorBox.style.backgroundColor = newColor;
  });
});