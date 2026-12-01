$(document).ready(function(){
    $('#form-registro')[0].reset();
	$("#form-registro").on('submit', function (e) {
        e.preventDefault();

		const expEmail = new RegExp(/^[0-9a-zA-Z._.-]+\@[0-9a-zA-Z._.-]+\.[0-9a-zA-Z]+$/); /* Verifica si es un formato de correo válido */
		const expTexto = new RegExp(/^\s*$/); /* Verifica si el campo esta vacío o sólo contiene espacios en blanco */
		const expNumeros = new RegExp(/^\d*$/); /* Verifica que solo se ingresen números */ 

		if (expTexto.test($("#nombre").val())) {
			message('El campo nombre es obligatorio');
			$("#nombre").focus();
			return;
		} else if ($("#telefono").val() == "") {
			message('El campo teléfono es obligatorio');
			$("#telefono").focus();
			return;
		} else if (!expNumeros.test($("#telefono").val())) {
			message('Sólo puede ingresar números');
			$("#telefono").focus();
			return;
		} else if ($("#correo").val() == "") {
			message('El campo correo es obligatorio');
			$("#correo").focus();
			return;
		} else if (!expEmail.test($("#correo").val())) {
			message('El formato del correo no es válido');
			$("#correo").focus();
			return;
		} else if ($("#pass").val() == "") {
			message('El campo contraseña es obligatorio');
			$("#pass").focus();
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