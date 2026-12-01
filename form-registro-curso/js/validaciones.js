$(document).ready(function(){
    $('#form-registro')[0].reset();
	$("#nombre").focus();
	$("#form-registro").on('submit', function (e) {
        e.preventDefault();

		const expEmail = new RegExp(/^[0-9a-zA-Z._.-]+\@[0-9a-zA-Z._.-]+\.[0-9a-zA-Z]+$/); /* Verifica si es un formato de correo válido */
		const expTexto = new RegExp(/^\s*$/); /* Verifica si el campo esta vacío o sólo contiene espacios en blanco */
		const expNumeros = new RegExp(/^\d*$/); /* Verifica que solo se ingresen números */ 

		if (expTexto.test($("#nombre").val())) {
			$("#nombre").focus();
			message('El campo nombre es obligatorio');
			return;
		} else if ($("#telefono").val() == "") {
			$("#telefono").focus();
			message('El campo teléfono es obligatorio');
			return;
		} else if (!expNumeros.test($("#telefono").val())) {
			$("#telefono").focus();
			message('Sólo puede ingresar números');
			return;
		} else if ($("#correo").val() == "") {
			$("#correo").focus();
			message('El campo correo es obligatorio');
			return;
		} else if (!expEmail.test($("#correo").val())) {
			$("#correo").focus();
			message('El formato del correo no es válido');
			return;
		} else if ($("#pass").val() == "") {
			$("#pass").focus();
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