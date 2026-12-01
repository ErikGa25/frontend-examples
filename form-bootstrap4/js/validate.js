$(document).ready(function() {
    $('.form-main')[0].reset();
	$("#inputEmail1").focus();
	$(".form-main").on('submit', function (e) {
        e.preventDefault();

        // expresion regular para validar email
		const expEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        $("#message-mail").addClass('message-cl');
        $("#message-pass").addClass('message-cl');
        $("#message-pass-c").addClass('message-cl');

		if ($("#inputEmail1").val().trim() === "") {
			$("#inputEmail1").focus();
            message("#message-mail", 'El campo correo es obligatorio.');
			return;
		} else if (!expEmail.test($("#inputEmail1").val())) {
			$("#inputEmail1").focus();
            message("#message-mail", 'El formato del correo no es válido.');
			return;
		} else if ($("#inputPassword").val().trim() === "") {
			$("#inputPassword").focus();
            message("#message-pass", 'El campo contraseña es obligatorio.');
			return;
		} else if ($("#inputPassword").val().trim() !== $("#inputCPassword").val().trim()) {
			$("#inputCPassword").focus();
            message("#message-pass-c", 'Las contraseñas no coinciden.');
			return;
		}

        message("#message-sucess", 'REGISTRO EXITOSO!');
	});
});

function message(id, text) {
    $(id).removeClass('message-cl');
    $(id).text(text);
}