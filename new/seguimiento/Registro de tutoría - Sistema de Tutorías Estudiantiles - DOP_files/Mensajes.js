/**************************************/
//Tecnológico de Costa Rica
//Octubre 2017
/**************************************/

var MensajesUsuario = {
    ErrorGeneral: 'Ocurrió un problema al procesar la solicitud, intentalo de nuevo.',
    ExitoGeneral: 'Solicitud procesada correctamente.',
    FormatoUsuarioIncorrecto: 'El formato de usuario es incorrecto.',
    FormatoContrasenaIncorrecto: 'El formato de contraseña es incorrecto.',
    ValidacionRangoFechas: 'El valor fecha Desde debe ser menor o igual al valor fecha Hasta.',
    ValidacionFechaHasta: 'El valor fecha Hasta debe ser menor o igual al día actual.',
    ErrorLogin: "El usuario no cuenta con una sesión activa, será redireccionado al login en 5 segundos.",
    ErrorLoginSr: "El usuario no cuenta con una sesión activa, será redireccionado al login en 5 segundos.",
    ErrorPaginaValida: "No tiene permisos para visualizar la página seleccionada, será redireccionado al Home del sistema en 5 segundos.",
    ErrorPaginaValidaSr: "No tiene permisos para visualizar la página seleccionada, será redireccionado al Home del sistema en 5 segundos."

}

var CodigosMensajes = {
    EXITO: 0,
    ERROR: -1,
    SESION_VACIA: -99,
    EXISTE: 1,
    CODIGO_NULOS: -98,
    CODIGO_REDIRECT_LOGIN: -48
}