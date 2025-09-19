document.getElementById('registroForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const contrasena = document.getElementById('contrasena').value;

    if (!nombre || !correo || !contrasena) {
        alert('Por favor, completa todos los campos');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
        alert('Por favor, introduce un correo electrónico válido');
        return;
    }

    if (contrasena.length < 8) {
        alert('La contraseña debe tener al menos 8 caracteres');
        return;
    }

    alert('¡Registro exitoso! Bienvenido ' + nombre);

    document.getElementById('registroForm').reset();
});
