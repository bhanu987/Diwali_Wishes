const gifs = [
    './assets/Cracker 1.gif',
    './assets/Cracker 2.gif',
    './assets/Cracker 3.gif',
    './assets/Cracker 4.gif'
  

]

let currentIndex=0;

let crackerBtn = document.querySelector('.btn-cracker');

crackerBtn.addEventListener('click', () => {
    
    
    // Function to display GIFs one by one
    function displayNextGif() {
      // Check if there are more GIFs to show
      if (currentIndex < gifs.length) {
       
        let container = document.querySelector('.gif-container');
         container.style.display = 'block'
        container.innerHTML = ''; // Clear previous GIF
  
        // Create img element for the current GIF and add it to the container
        const img = document.createElement('img');
        img.src = gifs[currentIndex];
        img.alt = `Cracker GIF ${currentIndex + 1}`;
        container.appendChild(img);
  
        // Move to the next GIF after the specified duration
        currentIndex++;
        setTimeout(displayNextGif,2000);
        console.log(currentIndex);
        
      } else {
    
        document.querySelector('.gif-container').innerHTML = '';
        document.querySelector('.gif-container').style.display = 'none'
        currentIndex = 0;

      }
    }
  
    // Start the GIF sequence
    displayNextGif();
  });