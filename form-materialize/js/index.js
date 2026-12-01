document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#form-registro');
    form.reset();

    const text_email = document.querySelector('#email');
    text_email.focus();

    const text_pass = document.querySelector('#password');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // expresion regular para validar email
		const expEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(text_email.value.trim() === "") {
            text_email.focus();
            message('El campo correo es obligatorio');
            return;
        } else if (!expEmail.test(text_email.value.trim())) {
            text_email.focus();
            message('El formato del correo no es válido');
			return;
		} else if(text_pass.value.trim() === "") {
            text_pass.focus();
            message('El campo contraseña es obligatorio');
            return;
        }

        Swal.fire({
            text: 'REGISTRO EXITOSO!',
            icon: 'success',
            confirmButtonText: 'Aceptar'
        })
    });
});

function message(texto) {
    Swal.fire({
        text: texto,
        icon: 'error',
        confirmButtonText: 'Regresar'
    })
}