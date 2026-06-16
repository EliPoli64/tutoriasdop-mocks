//Declara variables para manejo de los selectores de la pantalla
const ddlPeriodoCtrl = document.querySelector('#ddlPeriodo');
let ddlPeriodoInstancia;

const ddlSedeTutoriaCtrl = document.querySelector('#ddlSedeTutoria');
let ddlSedeTutoriaInstancia;

const ddlDepartamentoTutoriaCtrl = document.querySelector('#ddlDepartamentoTutoria');
let ddlDepartamentoTutoriaInstancia;

const ddlMateriaTutoriaCtrl = document.querySelector('#ddlMateriaTutoria');
let ddlMateriaTutoriaInstancia;

const ddlProfesorCtrl = document.querySelector('#ddlProfesor');
let ddlProfesorInstancia;

const ddlTipoTutoriaCtrl = document.querySelector('#ddlTipoTutoria');
let ddlTipoTutoriaInstancia;


$(document).ready(function () {
    //Carga la imagen de cargando
    $.LoadingOverlaySetup({ image: rootDirImage + "/Content/img/anim_tec.gif", maxSize: "128px", minSize: "75px", resizeInterval: 0, size: "100%" });

    $.LoadingOverlay("show");

    ConfigurarSelectores();
    CargarPeriodos();
    CargarCampusCentros();
    CargarTiposTutoria(null);
    CargarTablaVacia();

    $.LoadingOverlay("hide");
});
function CargarTablaVacia() {
    CargaDatosTabla([], ColumnasTablaCantidadTutorias, 'tablaAsistenciaTutoria',false);
}

function ConfigurarSelectores() {
    if (ddlPeriodoCtrl) {
        ddlPeriodoInstancia = InicializarChoices(ddlPeriodoInstancia, ddlPeriodoCtrl, false);
    }
    if (ddlSedeTutoriaCtrl) {
        ddlSedeTutoriaInstancia = InicializarChoices(ddlSedeTutoriaInstancia, ddlSedeTutoriaCtrl);
        DeshabilitarChoices(ddlSedeTutoriaInstancia);
    }
    if (ddlDepartamentoTutoriaCtrl) {
        ddlDepartamentoTutoriaInstancia = InicializarChoices(ddlDepartamentoTutoriaInstancia, ddlDepartamentoTutoriaCtrl);
        DeshabilitarChoices(ddlDepartamentoTutoriaInstancia);
    }
    if (ddlMateriaTutoriaCtrl) {
        ddlMateriaTutoriaInstancia = InicializarChoices(ddlMateriaTutoriaInstancia, ddlMateriaTutoriaCtrl);
        DeshabilitarChoices(ddlMateriaTutoriaInstancia);
    }
    if (ddlProfesorCtrl) {
        ddlProfesorInstancia = InicializarChoices(ddlProfesorInstancia, ddlProfesorCtrl);
        DeshabilitarChoices(ddlProfesorInstancia);
    }
    if (ddlTipoTutoriaCtrl) {
        ddlTipoTutoriaInstancia = InicializarChoices(ddlTipoTutoriaInstancia, ddlTipoTutoriaCtrl);
        DeshabilitarChoices(ddlTipoTutoriaInstancia);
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


$('#ddlPeriodo').on('change', function () {
    var idPeriodo = $('#ddlPeriodo').find(":selected").val();

    //Deshabilitar campos dependientes
    DeshabilitarChoices(ddlDepartamentoTutoriaInstancia);
    DeshabilitarChoices(ddlMateriaTutoriaInstancia);
    DeshabilitarChoices(ddlProfesorInstancia);

    //Limpiar campos dependientes
    ddlDepartamentoTutoriaInstancia.clearStore();
    ddlMateriaTutoriaInstancia.clearStore();
    ddlProfesorInstancia.clearStore();

    CargarTablaVacia();

    //Cargar campos dependientes
    if (idPeriodo > 0) {
        CargarDepartamentosMatricula(null, idPeriodo);
        CargarCursos(idPeriodo, null, null)
        CargarProfesores(idPeriodo, null, null, null)
    }
});

$('#ddlSedeTutoria').on('change', function () {
    var idSede = $('#ddlSedeTutoria').find(":selected").val();

    var idPeriodo = $('#ddlPeriodo').find(":selected").val();
    //Cargar campos dependientes
    if (idPeriodo > 0) {
        if (idSede == undefined) {
            idSede = null;
        }
        //Deshabilitar campos dependientes
        DeshabilitarChoices(ddlDepartamentoTutoriaInstancia);
        DeshabilitarChoices(ddlMateriaTutoriaInstancia);
        DeshabilitarChoices(ddlProfesorInstancia);
        //Limpiar campos dependientes
        ddlDepartamentoTutoriaInstancia.clearStore();
        ddlMateriaTutoriaInstancia.clearStore();
        ddlProfesorInstancia.clearStore();
        CargarDepartamentosMatricula(idSede, idPeriodo);
        CargarCursos(idPeriodo, idSede, null)
        CargarProfesores(idPeriodo, idSede, null, null)
    }
});

$('#ddlDepartamentoTutoria').on('change', function () {
    var idSede = $('#ddlSedeTutoria').find(":selected").val();

    var idPeriodo = $('#ddlPeriodo').find(":selected").val();

    var idDepartamento = $('#ddlDepartamentoTutoria').find(":selected").val();
    //Cargar campos dependientes
    if (idPeriodo > 0) {
        if (idSede == undefined) {
            idSede = null;
        }
        if (idDepartamento == undefined) {
            idDepartamento = null;
        }
        //Deshabilitar campos dependientes
        DeshabilitarChoices(ddlMateriaTutoriaInstancia);
        DeshabilitarChoices(ddlProfesorInstancia);
        //Limpiar campos dependientes
        ddlMateriaTutoriaInstancia.clearStore();
        ddlProfesorInstancia.clearStore();
        CargarCursos(idPeriodo, idSede, idDepartamento)
        CargarProfesores(idPeriodo, idSede, idDepartamento, null)
    }
});

$('#ddlMateriaTutoria').on('change', function () {
    var idSede = $('#ddlSedeTutoria').find(":selected").val();

    var idPeriodo = $('#ddlPeriodo').find(":selected").val();

    var idDepartamento = $('#ddlMateriaTutoria').find(":selected").val();

    var idMateria = $('#ddlMateriaTutoria').find(":selected").val();
    //Cargar campos dependientes
    if (idPeriodo > 0) {
        if (idSede == undefined) {
            idSede = null;
        }
        if (idDepartamento == undefined) {
            idDepartamento = null;
        }
        if (idMateria == undefined) {
            idMateria = null;
        }
        //Deshabilitar campos dependientes
        DeshabilitarChoices(ddlProfesorInstancia);
        //Limpiar campos dependientes
        ddlProfesorInstancia.clearStore();
        CargarProfesores(idPeriodo, idSede, idDepartamento, idMateria)
    }
});
function CargarCampusCentros() {
    $.LoadingOverlay("show");

    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerCampusCentros',
        dataType: 'json',
        type: 'GET',
        contentType: 'application/json',
        data: {},
        processData: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                ddlSedeTutoriaInstancia.setChoices(data.ObjetoRespuesta, 'ID_Sede', 'Descripcion', true);
                HabilitarChoices(ddlSedeTutoriaInstancia);
                LimpiarSeleccionChoices(ddlSedeTutoriaInstancia, '#ddlSedeTutoria');
                $.LoadingOverlay("hide");
            }
            else if (data.CodigoRespuesta == -3) {
                MostrarWarningError('Error', data.MensajeRespuesta);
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

function CargarTiposTutoria(idTipoTutoria) {
    $.LoadingOverlay("show");

    var parametros = "{idTipoTutoria:'" + idTipoTutoria + "' }";
    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerTipoTutoria',
        dataType: 'json',
        type: 'GET',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                ddlTipoTutoriaInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlTipoTutoriaInstancia);
                LimpiarSeleccionChoices(ddlTipoTutoriaInstancia, '#ddlTipoTutoria');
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

function CargarDepartamentosMatricula(idSede, idPeriodo) {
    $.LoadingOverlay("show");

    var parametros = "{idSede:" + idSede + ", idPeriodo:" + idPeriodo + " }";

    $.ajax({
        url: rootDirImage + 'Consultas/ObtenerDepartamentosMatricula',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                ddlDepartamentoTutoriaInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlDepartamentoTutoriaInstancia);
                LimpiarSeleccionChoices(ddlDepartamentoTutoriaInstancia, '#ddlDepartamentoTutoria');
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

function CargarCursos(idPeriodo, idSede, idDepartamento) {
    $.LoadingOverlay("show");

    var parametros = "{idMateriaPeriodo:" + null + ", idMateria:" + null + ", idPeriodo:" + idPeriodo + ", idSede:" + idSede + ", idDepartamento:" + idDepartamento + " }";

    $.ajax({
        url: rootDirImage + 'Consultas/ObtenerMateria',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                ddlMateriaTutoriaInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlMateriaTutoriaInstancia);
                LimpiarSeleccionChoices(ddlMateriaTutoriaInstancia, '#ddlMateriaTutoria');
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

function CargarProfesores(idPeriodo, idSede, idDepartamento, idMateria) {
    $.LoadingOverlay("show");

    let materia = $('#ddlMateriaTutoria').find(":selected").text();
    let valores = null;
    let codigo = null;

    if (materia != null && materia != undefined) {
        valores = materia.split(" - ");
        if (valores != null && valores != undefined && valores.length > 0) {
            codigo = valores[0];
        }
    }

    //var parametros = "{idMateria:" + idMateria + ", idPeriodo:" + idPeriodo + ", idSede:" + idSede + ", idDepartamento:" + idDepartamento + " }";
    var filtrosReporte = {
        ID_Periodo: idPeriodo,
        ID_SedeTutoria: $('#ddlSedeTutoria').find(":selected").val(),
        ID_DepartamentoTutoria: $('#ddlDepartamentoTutoria').find(":selected").val(),
        CodigoMateriaTutoria: codigo,
        ID_Profesor: $('#ddlProfesor').find(":selected").val()
    }

    var parametros = '{ "filtros":' + JSON.stringify(filtrosReporte) + '}';
    $.ajax({
        url: rootDirImage + 'Consultas/ObtenerListadoProfesores',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                ddlProfesorInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlProfesorInstancia);
                LimpiarSeleccionChoices(ddlProfesorInstancia, '#ddlProfesor');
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

function CargarCantidadTutorias() {
    $.LoadingOverlay("show");

    var idPeriodo = $('#ddlPeriodo').find(":selected").val();
    if (idPeriodo == undefined || idPeriodo == null) {
        MostrarWarningError('Error', '¡Debe seleccionarse un periodo antes de obtener su información!');
        return;
    }

    let materia = $('#ddlMateriaTutoria').find(":selected").text();
    let valores = null;
    let codigo = null;

    if (materia != null && materia != undefined) {
        valores = materia.split(" - ");
        if (valores != null && valores != undefined && valores.length > 0) {
            codigo = valores[0];
        }
    }

    var filtrosReporte = {
        ID_Periodo: idPeriodo,
        ID_SedeTutoria: $('#ddlSedeTutoria').find(":selected").val(),
        ID_DepartamentoTutoria: $('#ddlDepartamentoTutoria').find(":selected").val(),
        //ID_MateriaTutoria: $('#ddlMateriaTutoria').find(":selected").val(),
        CodigoMateriaTutoria: codigo,
        ID_Profesor: $('#ddlProfesor').find(":selected").val(),
        ID_TipoTutoria: $('#ddlTipoTutoria').find(":selected").val(),
    }



    var parametros = '{ "filtros":' + JSON.stringify(filtrosReporte) + '}';

    $.ajax({
        url: rootDirImage + 'Consultas/ObtenerCantidadConsultas',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                if (data.ObjetoRespuesta != null && data.ObjetoRespuesta.length > 0) {
                    CargaDatosTabla(data.ObjetoRespuesta, ColumnasTablaCantidadTutorias, 'tablaAsistenciaTutoria',false);
                }
                else {
                    CargaDatosTabla([], ColumnasTablaCantidadTutorias, 'tablaAsistenciaTutoria',false);
                }
                $.LoadingOverlay("hide");
            }
            else {
                $.LoadingOverlay("hide");
                MostrarWarningError('Error', 'Error al consultar lo registros asistencia a la tutoría seleccionada');
            }
        },
        error: function (jqXhr, textStatus, errorThrown) {
            $.LoadingOverlay("hide");

            MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
        }
    });
}

$("#btnBuscar").on('click', function () {
    CargarCantidadTutorias();
});

function ColumnasTablaCantidadTutorias() {
    var arrColumnas = [
        { "field": "Periodo", "title": "Periodo", "visible": true, "sortable": true },
        { "field": "Carnet", "title": "Carnet estudiante", "visible": true, "sortable": true, formatter: NumToStringFormatter },
        { "field": "Nombre", "title": "Estudiante", "visible": true, "sortable": true },
        { "field": "Consultas", "title": "Cantidad consultas", "visible": true, "sortable": true, formatter: NumToStringFormatter },
        { "field": "TipoTutoria", "title": "Tipo tutoría", "visible": true, "sortable": true },
        { "field": "Telefono", "title": "Teléfono", "visible": true, "sortable": true },
        { "field": "Email", "title": "Email", "visible": true, "sortable": true },
        { "field": "NumeroGrupo", "title": "Número grupo", "visible": true, "sortable": true, formatter: NumToStringFormatter },
        { "field": "Rn", "title": "Rn", "visible": true, "sortable": true, formatter: NumToStringFormatter },
        { "field": "IdMateriaRegistrada", "title": "Código materia registrada", "visible": true, "sortable": true },
        { "field": "MateriaRegistrada", "title": "Materia registrada", "visible": true, "sortable": true },
        { "field": "IdDeptoRegistrado", "title": "Código departamento registrada", "visible": true, "sortable": true },
        { "field": "DepartamentoRegistrado", "title": "Departamento registrado", "visible": true, "sortable": true },
        { "field": "IdSedeRegistrada", "title": "Campus o centro registrado", "visible": true, "sortable": true },
        { "field": "Profesor", "title": "Persona profesora", "visible": true, "sortable": true },
        { "field": "IdMateriaTutoria", "title": "Código materia tutoría", "visible": true, "sortable": true },
        { "field": "MateriaTutoria", "title": "Materia tutoría", "visible": true, "sortable": true },
        { "field": "IdDeptoTutoria", "title": "Código departamento tutoría", "visible": true, "sortable": true },
        { "field": "DepartamentoTutoria", "title": "Departamento tutoría", "visible": true, "sortable": true },
        { "field": "IdSedeTutoria", "title": "Campus o centro tutoría", "visible": true, "sortable": true },
    ];

    return arrColumnas;
};

$("#btnExportar").on('click', function () {
    var idTabla = "tablaAsistenciaTutoria";
    var tamanoPagina = 10;

    try {
        ExportarTablaExcel(idTabla, tamanoPagina, "Reporte Cantidad Consultas")
    } catch (e) {
        MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
    }

});

//function FechaFormatter(data) {
//    return FormatearFecha(data, true); //'dd-mm-yyyy'
//}

//function NumToStringFormatter(value, row, index) {
//    if (value != null && value != "") {
//        return '\u200C' + value;
//    }
//    else {
//        return "";
//    }
//};
