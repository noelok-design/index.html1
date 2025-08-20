function updateForm() {
  const shape = document.getElementById('shape').value;
  const inputsDiv = document.getElementById('inputs');
  let html = '';
  if (shape === 'slab') {
    html += '<label>Length (m):</label><input id="length" type="number" step="0.01">';
    html += '<label>Width (m):</label><input id="width" type="number" step="0.01">';
    html += '<label>Depth (m):</label><input id="depth" type="number" step="0.01">';
  } else if (shape === 'footing') {
    html += '<label>Length (m):</label><input id="length" type="number" step="0.01">';
    html += '<label>Width (m):</label><input id="width" type="number" step="0.01">';
    html += '<label>Depth (m):</label><input id="depth" type="number" step="0.01">';
  } else if (shape === 'cylinder') {
    html += '<label>Diameter (m):</label><input id="diameter" type="number" step="0.01">';
    html += '<label>Depth/Height (m):</label><input id="height" type="number" step="0.01">';
  }
  inputsDiv.innerHTML = html;
}

function calculate() {
  const shape = document.getElementById('shape').value;
  let volume = 0;
  if (shape === 'slab' || shape === 'footing') {
    const length = parseFloat(document.getElementById('length').value);
    const width = parseFloat(document.getElementById('width').value);
    const depth = parseFloat(document.getElementById('depth').value);
    if (length > 0 && width > 0 && depth > 0) {
      volume = length * width * depth;
    }
  } else if (shape === 'cylinder') {
    const diameter = parseFloat(document.getElementById('diameter').value);
    const height = parseFloat(document.getElementById('height').value);
    if (diameter > 0 && height > 0) {
      const radius = diameter / 2;
      volume = Math.PI * radius * radius * height;
    }
  }
  document.getElementById('result').innerHTML = volume > 0 
    ? 'Estimated volume: ' + volume.toFixed(2) + ' cubic metres' 
    : 'Please enter valid dimensions.';
}

// Initialize form on load
window.onload = updateForm;
