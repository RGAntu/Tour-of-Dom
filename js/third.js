const mainContainer = document.getElementById('main-container');
const section = document.createElement('section');
section.innerHTML = ` 
 <h1>A new section</h1>
 <p>A new section paragraph.</p>

`
mainContainer.appendChild(section);