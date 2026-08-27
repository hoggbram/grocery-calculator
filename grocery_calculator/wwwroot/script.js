
// default/test backend works
fetch('/api/hello')
    .then(response => response.text())
    .then(data => {
        document.getElementById('backend-message').textContent = data;
    })
    .catch(error => {
        console.error('Error fetching from backend:', error);
        document.getElementById('backend-message').textContent = 'Failed to reach backend.';
    });

function updateTotal() {
    const numberInputs = document.querySelectorAll('#box-container input[type="number"]');
    let total = 0;

    // calculate total divided amount
    numberInputs.forEach(input => {
        const value = parseFloat(input.value);
        if (!isNaN(value)) {
            total += value / 2;
        }
    });

    //round to cents
    document.getElementById('total-display').textContent = Math.round(total * 100) / 100;
}
function createBox() {
    // product box
    const wrapper = document.createElement('div');
    wrapper.className = 'item-box';

    // name of product
    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.placeholder = 'Product';

    // price of product
    const numberInput = document.createElement('input');
    numberInput.type = 'number';
    numberInput.placeholder = 'Price';
    numberInput.addEventListener('input', updateTotal);

    // remove product button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
        const boxCount = document.querySelectorAll('.item-box').length;
        // dont let it delete if theres only one item
        if (boxCount > 1) {
            wrapper.remove();
            updateTotal();
        }
    });

    wrapper.appendChild(nameInput);
    wrapper.appendChild(numberInput);
    wrapper.appendChild(deleteBtn);
    document.getElementById('box-container').appendChild(wrapper);
}

document.getElementById('add-box-btn').addEventListener('click', createBox);

// initialize site with one product box
createBox();