//Declara variables para manejo de los selectores de la pantalla
const ddlPeriodoCtrl = document.querySelector('#ddlPeriodo');
let ddlPeriodoInstancia;

const ddlEstudianteCtrl = document.querySelector('#ddlEstudiante');
let ddlEstudianteInstancia;

$(document).ready(function () {
    //Carga la imagen de cargando
    $.LoadingOverlaySetup({ image: rootDirImage + "/Content/img/anim_tec.gif", maxSize: "128px", minSize: "75px", resizeInterval: 0, size: "100%" });

    $.LoadingOverlay("show");
    ConfigurarSelectores();
    CargarPeriodos();
    CargarTablaVacia();

    $.LoadingOverlay("hide");
});

function ConfigurarSelectores() {
    if (ddlEstudianteCtrl) {
        ddlEstudianteInstancia = InicializarChoices(ddlEstudianteInstancia, ddlEstudianteCtrl);
        DeshabilitarChoices(ddlEstudianteInstancia);
    }
    if (ddlPeriodoCtrl) {
        ddlPeriodoInstancia = InicializarChoices(ddlPeriodoInstancia, ddlPeriodoCtrl, false);
    }
}

function CargarPeriodos() {
    $.LoadingOverlay("show");

    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerPeriodos',
        dataType: 'json',
        type: 'GET',
        contentType: 'application/json',
        data: {},
        processData: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                ddlPeriodoInstancia.setChoices(data.ObjetoRespuesta, 'ID_Periodo', 'Descripcion', true);
                LimpiarSeleccionChoices(ddlPeriodoInstancia, '#ddlPeriodo');
                $.LoadingOverlay("hide");
            }
            else {
                $.LoadingOverlay("hide");

                MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');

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
function LimpiarCamposFiltrosEstudiante() {
    $('#txtCarne').val('');
    $('#txtNombre').val('');
}

$("#btnReiniciarEstudiante").on('click', function () {
    ddlEstudianteInstancia.clearStore();
    LimpiarCamposFiltrosEstudiante();
    LimpiarSeleccionChoices(ddlEstudianteInstancia, '#ddlEstudiante');
    CargarTablaVacia();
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
                        HabilitarChoices(ddlEstudianteInstancia);
                        LimpiarSeleccionChoices(ddlEstudianteInstancia, '#ddlEstudiante');
                        MostrarMensajeExito("Búsqueda finalizada", "El resultado de la búsqueda fue cargado exitosamente en el selector de la persona");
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
                        HabilitarChoices(ddlEstudianteInstancia);
                        LimpiarSeleccionChoices(ddlEstudianteInstancia, '#ddlEstudiante');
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

function CargarTablaVacia() {
    CargaDatosTabla([], ColumnasTablaMatriculaEstudiante, 'tablaMatriculaEstudiante', true);
}

function ColumnasTablaMatriculaEstudiante() {
    var arrColumnas = [
        { "field": "Carnet", "title": "Carnet", "visible": true, "sortable": true, formatter: NumToStringFormatter },
        //{ "field": "Estudiante", "title": "Estudiante", "visible": true, "sortable": true },
        { "field": "Codigo", "title": "Código materia", "visible": true, "sortable": true },
        { "field": "Materia", "title": "Materia", "visible": true, "sortable": true },
        { "field": "Estado", "title": "Código estado", "visible": true, "sortable": true }, 
        { "field": "Rn", "title": "Rn", "visible": true, "sortable": true, formatter: NumToStringFormatter },
        { "field": "NumeroGrupo", "title": "Grupo", "visible": true, "sortable": true, formatter: NumToStringFormatter },
        { "field": "Sede", "title": "Campus o centro", "visible": true, "sortable": true },
        { "field": "Profesor", "title": "Profesor(a)", "visible": true, "sortable": true },
        { "field": "Periodo", "title": "Periodo", "visible": true, "sortable": true },
    ];
    return arrColumnas;
};

function CargarMatriculaEstudiantePeriodo() {
    $.LoadingOverlay("show");

    var idPeriodo = $('#ddlPeriodo').find(":selected").val();
    if (idPeriodo == undefined || idPeriodo == null) {
        MostrarWarningError('Error', '¡Debe seleccionar un periodo para buscar la información de la matrícula!');
        return;
    }

    var idEstudiante = $('#ddlEstudiante').find(":selected").val();
    if (idEstudiante == undefined || idEstudiante == null) {
        MostrarWarningError('Error', '¡Debe seleccionarse una persona estudiante para buscar la información de su matrícula!');
        return;
    }
    var estudianteSeleccionado = $("#ddlEstudiante").find(":selected").text();
    var carnet = null;
    if (estudianteSeleccionado != undefined) {
        estudianteSeleccionado = estudianteSeleccionado.split(" - ");
        if (estudianteSeleccionado[0] != null && estudianteSeleccionado[0].length > 0) {
            carnet = estudianteSeleccionado[0];
        }
    }

    var parametros = "{idPeriodo:" + idPeriodo + ", carnet:" + carnet + " }";

    $.ajax({
        url: rootDirImage + 'Consultas/ObtenerMatriculaEstudiante',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                if (data.ObjetoRespuesta != null && data.ObjetoRespuesta.length > 0) {
                    CargaDatosTabla(data.ObjetoRespuesta, ColumnasTablaMatriculaEstudiante, 'tablaMatriculaEstudiante', true);
                }
                else {
                    CargaDatosTabla([], ColumnasTablaMatriculaEstudiante, 'tablaMatriculaEstudiante', true);
                }
                $.LoadingOverlay("hide");
            }
            else {
                $.LoadingOverlay("hide");
                MostrarWarningError('Error', 'Error al consultar la matrícula de la persona estudiante seleccionada');
            }
        },
        error: function (jqXhr, textStatus, errorThrown) {
            $.LoadingOverlay("hide");

            MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
        }
    });
}

$("#btnBuscar").on('click', function () {
    CargarMatriculaEstudiantePeriodo();
});
