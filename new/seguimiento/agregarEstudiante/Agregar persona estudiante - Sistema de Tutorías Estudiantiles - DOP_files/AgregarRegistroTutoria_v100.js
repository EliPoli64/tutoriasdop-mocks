//Declara variables para manejo de los selectores de la pantalla
const ddlEstudianteCtrl = document.querySelector('#ddlEstudiante');
let ddlEstudianteInstancia;

$(document).ready(function () {
    //Carga la imagen de cargando
    $.LoadingOverlaySetup({ image: rootDirImage + "/Content/img/anim_tec.gif", maxSize: "128px", minSize: "75px", resizeInterval: 0, size: "100%" });

    $.LoadingOverlay("show");
    ConfigurarSelectores();
    CargarDetalleTutoria(null);
    CargarEstudiantesMatricula(null);

    $.LoadingOverlay("hide");
});

function ConfigurarSelectores() {
    if (ddlEstudianteCtrl) {
        ddlEstudianteInstancia = InicializarChoices(ddlEstudianteInstancia, ddlEstudianteCtrl);
    }
}
function CargarDetalleTutoria(idTutoria) {
    $.LoadingOverlay("show");

    if (idTutoria == undefined || idTutoria == null) {
        idTutoria = -1
    }
    var parametros = "{idTutoria:" + idTutoria + " }";

    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerTutoria',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                if (data.ObjetoRespuesta != null && data.ObjetoRespuesta.length > 0) {
                    $('#txtPeriodo').val(data.ObjetoRespuesta[0].Periodo);
                    //$('#txtSede').val(data.ObjetoRespuesta[0].CodSede);
                    //$('#txtDepartamento').val(data.ObjetoRespuesta[0].Departamento);
                    $('#txtCurso').val(data.ObjetoRespuesta[0].Materia);
                    $('#txtIdCurso').val(data.ObjetoRespuesta[0].ID_MateriaPeriodo);
                    $('#txtTutor').val(data.ObjetoRespuesta[0].Tutor);
                    $('#txtTipoTutoria').val(data.ObjetoRespuesta[0].TipoTutoria);
                    $('#txtSemana').val(data.ObjetoRespuesta[0].NumeroSemana);
                    $('#txtFechaTutoria').val(FormatearFecha(data.ObjetoRespuesta[0].FechaTutoria,true));
                    $('#txtTutoria').val(data.ObjetoRespuesta[0].ID_Tutoria);                     
                }
                $.LoadingOverlay("hide");
            }
            else {
                $.LoadingOverlay("hide");

                if (data.CodigoRespuesta == -999) {
                    window.location = rootDirImage + "Login/CerrarSesion";
                }
            }
        },
        error: function (jqXhr, textStatus, errorThrown) {
            $.LoadingOverlay("hide");

            MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
        }
    });
}

function CargarEstudiantesMatricula(idMateriaPeriodo) {
    $.LoadingOverlay("show");

    if (idMateriaPeriodo == undefined || idMateriaPeriodo == null) {
        idMateriaPeriodo = -1
    }
    var parametros = "{idMateriaPeriodo:" + idMateriaPeriodo + " }";

    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerEstudianteMatriculados',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                if (data.ObjetoRespuesta != null && data.ObjetoRespuesta.length > 0) {
                    ddlEstudianteInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                    LimpiarEstudianteSeleccionado();
                }
                $.LoadingOverlay("hide");
            }
            else {
                $.LoadingOverlay("hide");

                if (data.CodigoRespuesta == -999) {
                    window.location = rootDirImage + "Login/CerrarSesion";
                }
            }
        },
        error: function (jqXhr, textStatus, errorThrown) {
            $.LoadingOverlay("hide");

            MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
        }
    });
}

function RegistrarEstudianteTutoria() {
    $.LoadingOverlay("show");
    var idTutoria = $("#txtTutoria").val();
    var idMateriaPeriodo = $("#txtIdCurso").val();
    var idEstudiante = $("#ddlEstudiante").find(":selected").val();

    var estudianteSeleccionado = $("#ddlEstudiante").find(":selected").text();
    var carnet = null;
    if (estudianteSeleccionado != undefined) {
        estudianteSeleccionado = estudianteSeleccionado.split(" - ");
        if (estudianteSeleccionado[0] != null && estudianteSeleccionado[0].length > 0) {
            carnet = estudianteSeleccionado[0];
        }
    }

    if (idTutoria > 0 && idMateriaPeriodo > 0 && (idEstudiante != undefined && idEstudiante != null && idEstudiante != '')) {
        var parametros = "{idEstudiante:" + idEstudiante + ", carnet:" + carnet + ", idTutoria:" + idTutoria + ", idMateriaPeriodo:" + idMateriaPeriodo + " }";
        $.ajax({
            url: rootDirImage + 'RegistroTutoria/RegistrarEstudianteTutoria',
            dataType: 'json',
            type: 'POST',
            contentType: 'application/json',
            data: parametros,
            processData: false,
            async: false,
            success: function (data, textStatus, jQxhr) {
                if (data.CodigoRespuesta == 0) {
                    let mensaje = 'Registro agregado exitosamente con el número: ' + data.ObjetoRespuesta;
                    MostrarMensajeExito('Éxito', mensaje);
                    LimpiarEstudianteSeleccionado();
                    LimpiarCamposFiltrosEstudiante();
                    $.LoadingOverlay("hide");
                }
                else
                {
                    if (data.CodigoRespuesta == -2 && data.MensajeRespuesta != null) {
                        MostrarWarningError('Error', data.MensajeRespuesta);
                    }
                    else {
                        $.LoadingOverlay("hide");
                        MostrarWarningError('Error', 'Ocurrió un error al intentar registrar la persona estudiante en la tutoría');
                    }
                }
            },
            error: function (jqXhr, textStatus, errorThrown) {
                $.LoadingOverlay("hide");

                MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
            }
        })
    }
    else {

        MostrarWarningError('Error', '¡Falta información en alguno de los siguientes campos: Tipo Tutoría, Semana, Curso, Persona tutora, Fecha tutoría!');
    }
}

function LimpiarCamposFiltrosEstudiante() {
    $('#txtCarne').val('');
    $('#txtNombre').val('');
}

$("#btnGuardarAsistencia").on('click', function () {
    var idEstudiante = $("#ddlEstudiante").find(":selected").val();
    if (idEstudiante != undefined && idEstudiante != null && idEstudiante != '') {
        RegistrarEstudianteTutoria();
    }
    else {
        MostrarWarningError('Error', '¡No se ha seleccionado una persona estudiante para registrar su asistencia a la tutoria!');
    }
});

$("#btnBuscarEstudiante").on('click', function () {
    var carnet = $("#txtCarne").val();
    var nombre = $("#txtNombre").val();

    if (carnet == "" && nombre == "") {
        MostrarWarningError('Error', 'Debe escribir el carné o el nombre del estudiante a buscar en el DAR');
    }
    else if (carnet != "" && nombre != "") {
        MostrarWarningError('Error', 'Solo debe escribir el carnet o el nombre del estudiante a buscar en el DAR, no ambos');
    }
    else if (carnet != "" && nombre == "") {
        buscarCarnet();
    }
    else if (carnet == "" && nombre != "") {
        buscarNombre();
    }
});

function buscarCarnet() {
    var carnet = $("#txtCarne").val();

    if (carnet == "" || carnet == undefined || carnet == null) {
        MostrarWarningError('Error', 'Debe escribir el carné de la persona estudiante a buscar en el DAR');
    }
    else {
        $.LoadingOverlay("show");

        var parametros = "{carnet:" + carnet + " }";

        $.ajax({
            url: rootDirImage + 'RegistroTutoria/BuscarEstudiantesPorCarnet',
            dataType: 'json',
            type: 'POST',
            contentType: 'application/json',
            data: parametros,
            processData: false,
            async: false,
            success: function (data, textStatus, jQxhr) {
                if (data.CodigoRespuesta == 0) {
                    if (data.ObjetoRespuesta != null && data.ObjetoRespuesta.length > 0) {
                        ddlEstudianteInstancia.clearStore();
                        ddlEstudianteInstancia.setChoices(data.ObjetoRespuesta, 'Value', 'Text', true);
                        LimpiarEstudianteSeleccionado();
                        MostrarMensajeExito("Búsqueda finalizada","El resultado de la búsqueda fue cargado exitosamente en el selector de la persona");
                    }
                    else {
                        MostrarWarningError("Advertencia", "No se encontró información asociada al número de carné indicado");
                    }
                    $.LoadingOverlay("hide");
                }
                else {
                    $.LoadingOverlay("hide");

                    if (data.CodigoRespuesta == -999) {
                        window.location = rootDirImage + "Login/CerrarSesion";
                    }
                }
            },
            error: function (jqXhr, textStatus, errorThrown) {
                $.LoadingOverlay("hide");

                MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
            }
        })
    }
};

function buscarNombre() {
    var nombre = $("#txtNombre").val();
    if (nombre == "" || nombre == undefined || nombre == null) {
        MostrarWarningError('Error', 'Debe escribir el nombre de la persona estudiante a buscar en el DAR');
    }
    else {
        $.LoadingOverlay("show");

        var parametros = "{nombre:" + JSON.stringify(nombre) + " }";

        $.ajax({
            url: rootDirImage + 'RegistroTutoria/BuscarEstudiantesPorNombre',
            dataType: 'json',
            type: 'POST',
            contentType: 'application/json',
            data: parametros,
            processData: false,
            async: false,
            success: function (data, textStatus, jQxhr) {
                if (data.CodigoRespuesta == 0) {
                    if (data.ObjetoRespuesta != null && data.ObjetoRespuesta.length > 0) {
                        ddlEstudianteInstancia.clearStore();
                        ddlEstudianteInstancia.setChoices(data.ObjetoRespuesta, 'Value', 'Text', true);
                        MostrarMensajeExito("Búsqueda finalizada", "El resultado de la búsqueda fue cargado exitosamente en el selector de la persona estudiante");
                    }
                    else {
                        MostrarWarningError("Advertencia", "No se encontró información asociada al nombre indicado");
                    }
                    $.LoadingOverlay("hide");
                }
                else {
                    $.LoadingOverlay("hide");

                    if (data.CodigoRespuesta == -999) {
                        window.location = rootDirImage + "Login/CerrarSesion";
                    }
                }
            },
            error: function (jqXhr, textStatus, errorThrown) {
                $.LoadingOverlay("hide");

                MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
            }
        })
    }
};

function LimpiarEstudianteSeleccionado() {
    ddlEstudianteInstancia.removeActiveItems();
    $('#ddlEstudiante').val('');
}

$("#btnRegresar").on('click', function () {
    var idTutoria = $("#txtTutoria").val();
    if (idTutoria > 0) {
        if (AsignarTutoria(idTutoria, true)) {
            window.location = "../Registro%20de%20tutor%C3%ADa%20-%20Sistema%20de%20Tutor%C3%ADas%20Estudiantiles%20-%20DOP.htm";
        }
    }
    else {
        MostrarWarningError('Error', '¡No de pudo obterner el número de la tutoría a la que se regresará en la pantalla principal!');
    }
});

$("#btnReiniciarEstudiante").on('click', function () {
    ddlEstudianteInstancia.clearStore();
    CargarEstudiantesMatricula(null);
    LimpiarCamposFiltrosEstudiante();
});
