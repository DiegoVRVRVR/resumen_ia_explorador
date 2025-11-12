function toggleCode(button) {
    const pre = button.parentNode.nextElementSibling;
    if (pre.style.display === 'none') {
        pre.style.display = 'block';
        button.textContent = 'Ocultar Código';
    } else {
        pre.style.display = 'none';
        button.textContent = 'Mostrar Código';
    }
}

function copyCode(button) {
    const pre = button.parentNode.nextElementSibling;
    const code = pre.querySelector('code');
    if (code) {
        navigator.clipboard.writeText(code.textContent).then(() => {
            button.textContent = '¡Copiado!';
            setTimeout(() => button.textContent = 'Copiar Código', 2000);
        });
    }
}

// Hide all code blocks initially and add buttons
document.addEventListener('DOMContentLoaded', function() {
    const pres = document.querySelectorAll('pre');
    pres.forEach(pre => {
        pre.style.display = 'none';
        const container = document.createElement('div');
        container.style.marginBottom = '10px';

        const showButton = document.createElement('button');
        showButton.textContent = 'Mostrar Código';
        showButton.onclick = function() { toggleCode(this); };
        showButton.style.marginRight = '10px';

        const copyButton = document.createElement('button');
        copyButton.textContent = 'Copiar Código';
        copyButton.onclick = function() { copyCode(this); };

        container.appendChild(showButton);
        container.appendChild(copyButton);
        pre.parentNode.insertBefore(container, pre);
    });
});