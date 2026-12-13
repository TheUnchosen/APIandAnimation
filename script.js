
async function getJoke() {
  try {
    const response = await fetch('https://api.chucknorris.io/jokes/random');
    
    const data = await response.json();
    
    alert(data.value);
    

  } catch (error) {
    console.error('Error fetching data:', error);
  }
}



let button = document.querySelector('.norris-button');
  button.addEventListener('click', function() {
    getJoke() 
  })
