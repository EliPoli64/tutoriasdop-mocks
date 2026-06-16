//Declara variables para manejo de los selectores de la pantalla
const ddlPeriodoCtrl = document.querySelector('#ddlPeriodo');
let ddlPeriodoInstancia;

const ddlSedeCtrl = document.querySelector('#ddlSede');
let ddlSedeInstancia;

const ddlDepartamentoCtrl = document.querySelector('#ddlDepartamento');
let ddlDepartamentoInstancia;

const ddlCursoCtrl = document.querySelector('#ddlCurso');
let ddlCursoInstancia;

const ddlTipoTutoriaCtrl = document.querySelector('#ddlTipoTutoria');
let ddlTipoTutoriaInstancia;

const ddlTutorCtrl = document.querySelector('#ddlTutor');
let ddlTutorInstancia;

const ddlSemanaCtrl = document.querySelector('#ddlSemana');
let ddlSemanaInstancia;

const ddlTutoriaCtrl = document.querySelector('#ddlTutoria');
let ddlTutoriaInstancia;

$(document).ready(function () {
    //Carga la imagen de cargando
    $.LoadingOverlaySetup({ image: rootDirImage + "/Content/img/anim_tec.gif", maxSize: "128px", minSize: "75px", resizeInterval: 0, size: "100%" });

    $.LoadingOverlay("show");
    ConfigurarSelectores();
    CargarPeriodos();
    //CargarCampusCentros();
    //CargarTiposTutoria(null);
    CargarTablaVacia();

    let idTutoria = ObtieneIdTutoriaRegresar();
    if (idTutoria != '') {
        $.LoadingOverlay("show");
        setTimeout(() => {
            RecargarTutoria(idTutoria);
        }, 1000);//se requiere dar ese delay de 1 segundo para que los selectores terminen de cargar y al regresar de agregar o editar se haga correctamente la selección del valor de cada selector
    }
    //el else no es necesario ya que es la carga normal inicial de la pagina, cuando si hay id de tutoría es porque regresa de otra página hija y debe cargar los valores de la tutoría.
    $.LoadingOverlay("hide");
});

function CargarTablaVacia() {
    CargaDatosTabla([], ColumnasTablaAsistenciaTutoria, 'tablaAsistenciaTutoria',true);
}
function ConfigurarSelectores() {
    if (ddlPeriodoCtrl) {
        ddlPeriodoInstancia = InicializarChoices(ddlPeriodoInstancia, ddlPeriodoCtrl, false);
    }
    if (ddlSedeCtrl) {
        ddlSedeInstancia = InicializarChoices(ddlSedeInstancia, ddlSedeCtrl);
        DeshabilitarChoices(ddlSedeInstancia);
    }
    if (ddlDepartamentoCtrl) {
        ddlDepartamentoInstancia = InicializarChoices(ddlDepartamentoInstancia, ddlDepartamentoCtrl);
        DeshabilitarChoices(ddlDepartamentoInstancia);
    }
    if (ddlCursoCtrl) {        
        ddlCursoInstancia = InicializarChoices(ddlCursoInstancia, ddlCursoCtrl);
        DeshabilitarChoices(ddlCursoInstancia);
    }

    if (ddlTipoTutoriaCtrl) {
        ddlTipoTutoriaInstancia = InicializarChoices(ddlTipoTutoriaInstancia, ddlTipoTutoriaCtrl);
        DeshabilitarChoices(ddlTipoTutoriaInstancia);
    }

    if (ddlTutorCtrl) {
        ddlTutorInstancia = InicializarChoices(ddlTutorInstancia, ddlTutorCtrl);
        DeshabilitarChoices(ddlTutorInstancia);
    }

    if (ddlSemanaCtrl) {
        ddlSemanaInstancia = InicializarChoices(ddlSemanaInstancia, ddlSemanaCtrl);
        DeshabilitarChoices(ddlSemanaInstancia);
    }
    if (ddlTutoriaCtrl) {
        ddlTutoriaInstancia = InicializarChoices(ddlTutoriaInstancia, ddlTutoriaCtrl);
        DeshabilitarChoices(ddlTutoriaInstancia);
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
                //$('#ddlPeriodo').append("<option value='null' select>Seleccionar Periodo...</option>");

                //$.each(data.ObjetoRespuesta, function (index, value) {
                //    $('#ddlPeriodo').append('<option value="' + value["ID_Periodo"] + '">' + value["Descripcion"] + '</option>');
                //});
                ddlPeriodoInstancia.setChoices(data.ObjetoRespuesta, 'ID_Periodo', 'Descripcion', true);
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
    DeshabilitarChoices(ddlSedeInstancia);
    DeshabilitarChoices(ddlDepartamentoInstancia);
    DeshabilitarChoices(ddlCursoInstancia);
    DeshabilitarChoices(ddlTutorInstancia);
    DeshabilitarChoices(ddlTipoTutoriaInstancia);
    DeshabilitarChoices(ddlSemanaInstancia);
    DeshabilitarChoices(ddlTutoriaInstancia);
    $('#dtpFechaTutoria').prop('disabled', true);

    //Limpiar campos dependientes
    ddlSedeInstancia.clearStore();
    ddlDepartamentoInstancia.clearStore();
    ddlCursoInstancia.clearStore();
    ddlTutorInstancia.clearStore();
    LimpiarTipoTutoriaSeleccionada();
    $('#dtpFechaTutoria').val('');
    ddlSemanaInstancia.clearStore();
    ddlTutoriaInstancia.clearStore();
    CargarTablaVacia();

    //Cargar campos dependientes
    if (idPeriodo > 0) {
        CargarCampusCentros();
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
               //$('#ddlSede').append("<option value='null' selected>Seleccionar Campus o Centro...</option>");

               // $.each(data.ObjetoRespuesta, function (index, value) {
               //     $('#ddlSede').append('<option value="' + value["ID_Sede"] + '">' + value["Descripcion"] + '</option>');
                // });
                ddlSedeInstancia.setChoices(data.ObjetoRespuesta, 'ID_Sede', 'Descripcion', true);
                HabilitarChoices(ddlSedeInstancia);
                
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

            MostrarWarningError('Error','¡Ocurrió un problema, inténtelo de nuevo!');
        }
    });
}

$('#ddlTipoTutoria').on('change', function () {
    var idTipoTutoria = $('#ddlTipoTutoria').find(":selected").val();

    //Deshabilitar campos dependientes
    DeshabilitarChoices(ddlSemanaInstancia);
    DeshabilitarChoices(ddlTutoriaInstancia);
    $('#dtpFechaTutoria').prop('disabled', true);

    //Limpiar campos dependientes
    $('#dtpFechaTutoria').val('');
    LimpiarSemanaSeleccionada();
    ddlTutoriaInstancia.clearStore();
    CargarTablaVacia();

    //Cargar campos dependientes
    if (idTipoTutoria > 0) {
        $('#dtpFechaTutoria').prop('disabled', false);
    }
});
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
                //$('#ddlSede').append("<option value='null' selected>Seleccionar Campus o Centro...</option>");

                // $.each(data.ObjetoRespuesta, function (index, value) {
                //     $('#ddlSede').append('<option value="' + value["ID_Sede"] + '">' + value["Descripcion"] + '</option>');
                // });
                ddlTipoTutoriaInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                LimpiarTipoTutoriaSeleccionada();
                HabilitarChoices(ddlTipoTutoriaInstancia);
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

$('#ddlSede').on('change', function () {    
    var idSede = $('#ddlSede').find(":selected").val();

    //Deshabilitar campos dependientes
    DeshabilitarChoices(ddlDepartamentoInstancia);
    DeshabilitarChoices(ddlCursoInstancia);
    DeshabilitarChoices(ddlTutorInstancia);
    DeshabilitarChoices(ddlTipoTutoriaInstancia);
    DeshabilitarChoices(ddlSemanaInstancia);
    DeshabilitarChoices(ddlTutoriaInstancia);
    $('#dtpFechaTutoria').prop('disabled', true);

    //Limpiar campos dependientes       
    ddlDepartamentoInstancia.clearStore();
    ddlCursoInstancia.clearStore();
    ddlTutorInstancia.clearStore();
    LimpiarTipoTutoriaSeleccionada();
    $('#dtpFechaTutoria').val('');
    LimpiarSemanaSeleccionada();
    ddlTutoriaInstancia.clearStore();
    CargarTablaVacia();

    //Cargar campos dependientes
    if (idSede > 0) {
        CargarDepartamentosSede(idSede);
    }
});

function CargarDepartamentosSede(idSede) {
    $.LoadingOverlay("show");

    var idPeriodo = $('#ddlPeriodo').find(":selected").val();

    var parametros = "{idSede:" + idSede + ", idPeriodo:" + idPeriodo + " }";
    

    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerDepartamentosSede', 
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros, 
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                //$('#ddlDepartamento').append("<option value='null' selected>Seleccionar Departamento...</option>");

                //$.each(data.ObjetoRespuesta, function (index, value) {
                //    $('#ddlDepartamento').append('<option value="' + value["Identificador"] + '">' + value["Texto"] + '</option>');
                //});
                ddlDepartamentoInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlDepartamentoInstancia);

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

$('#ddlDepartamento').on('change', function () {
    var idPeriodo = $('#ddlPeriodo').find(":selected").val();
    var idSede = $('#ddlSede').find(":selected").val();
    var idDepartamento = $('#ddlDepartamento').find(":selected").val();

    //Deshabilitar campos dependientes
    DeshabilitarChoices(ddlCursoInstancia);
    DeshabilitarChoices(ddlTutorInstancia);
    DeshabilitarChoices(ddlTipoTutoriaInstancia);
    DeshabilitarChoices(ddlSemanaInstancia);
    DeshabilitarChoices(ddlTutoriaInstancia);
    $('#dtpFechaTutoria').prop('disabled', true);

    //Limpiar campos dependientes
    ddlCursoInstancia.clearStore();
    ddlTutorInstancia.clearStore();
    LimpiarTipoTutoriaSeleccionada();
    $('#dtpFechaTutoria').val('');
    LimpiarSemanaSeleccionada();
    ddlTutoriaInstancia.clearStore();
    CargarTablaVacia();

    //Cargar campos dependientes
    if (idDepartamento) {
        CargarCursos(idPeriodo, idSede, idDepartamento);
    }
});
function CargarCursos(idPeriodo, idSede, idDepartamento) {
    $.LoadingOverlay("show");

    var parametros = "{idMateriaPeriodo:" + null + ", idMateria:" + null + ", idPeriodo:" + idPeriodo + ", idSede:" + idSede + ", idDepartamento:" + idDepartamento + " }";
    
    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerMateriaPeriodo',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                //$('#ddlCurso').append("<option value='null' selected>Seleccionar Curso...</option>");

                //$.each(data.ObjetoRespuesta, function (index, value) {
                //    $('#ddlCurso').append('<option value="' + value["Identificador"] + '">' + value["Texto"] + '</option>');
                //});

                ddlCursoInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlCursoInstancia);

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

$('#ddlCurso').on('change', function () {
    var idMateriaPeriodo = $('#ddlCurso').find(":selected").val();

    //Deshabilitar campos dependientes
    DeshabilitarChoices(ddlTutorInstancia);
    DeshabilitarChoices(ddlTipoTutoriaInstancia);
    DeshabilitarChoices(ddlSemanaInstancia);
    DeshabilitarChoices(ddlTutoriaInstancia);
    $('#dtpFechaTutoria').prop('disabled', true);

    //Limpiar campos dependientes
    ddlTutorInstancia.clearStore();
    LimpiarTipoTutoriaSeleccionada();
    $('#dtpFechaTutoria').val('');
    LimpiarSemanaSeleccionada();
    ddlTutoriaInstancia.clearStore();
    CargarTablaVacia();

    //Cargar campos dependientes
    if (idMateriaPeriodo > 0) {
        CargarTutores(idMateriaPeriodo);
    }
});
function CargarTutores(idMateriaPeriodo) {
    $.LoadingOverlay("show");
    var idPeriodo = null; // se envía nulo porque priva el criterio de materia periodo.
    var parametros = "{idPeriodo:" + idPeriodo + ",idMateriaPeriodo:" + idMateriaPeriodo + " }";

    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerTutores',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                //$('#ddlTutor').append("<option value='null' selected>Seleccionar persona tutora...</option>");

                //$.each(data.ObjetoRespuesta, function (index, value) {
                //    $('#ddlTutor').append('<option value="' + value["Identificador"] + '">' + value["Texto"] + '</option>');
                //});
                ddlTutorInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlTutorInstancia);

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

$('#ddlTutor').on('change', function () {    
    var idTutor = $('#ddlTutor').find(":selected").val();

    //Deshabilitar campos dependientes
    DeshabilitarChoices(ddlTipoTutoriaInstancia);
    DeshabilitarChoices(ddlSemanaInstancia);
    DeshabilitarChoices(ddlTutoriaInstancia);
    $('#dtpFechaTutoria').prop('disabled', true);

    //Limpiar campos dependientes
    LimpiarTipoTutoriaSeleccionada();
    $('#dtpFechaTutoria').val('');
    LimpiarSemanaSeleccionada();
    ddlTutoriaInstancia.clearStore();
    CargarTablaVacia();

    //Cargar campos dependientes
    if (idTutor > 0) {
        CargarTiposTutoria(null);
    }
});

$('#ddlSemana').on('change', function () {
    var idMateriaPeriodo = $('#ddlCurso').find(":selected").val();
    var idTutor = $('#ddlTutor').find(":selected").val();
    var idSemana = $('#ddlSemana').find(":selected").val();
    var fechaTutoria = $('#dtpFechaTutoria').val();
    var idTipoTutoria = $('#ddlTipoTutoria').find(":selected").val();
    
    //Deshabilitar campos dependientes
    DeshabilitarChoices(ddlTutoriaInstancia);

    //Limpiar campos dependientes
    if (idSemana > 0) { //solo se debe limpiar si tiene una semana seleccionada
        $('#dtpFechaTutoria').val('');
        fechaTutoria = null;
    }    
    ddlTutoriaInstancia.clearStore();
    CargarTablaVacia();

    //Cargar campos dependientes
    if (idMateriaPeriodo > 0 && idTutor > 0) {
        CargarTutorias(idMateriaPeriodo, idTutor, idSemana, fechaTutoria, idTipoTutoria);
    }
});

function CargarTutorias(idMateriaPeriodo, idTutor, idSemana, fechaTutoria, idTipoTutoria) {
    $.LoadingOverlay("show");

    if (idSemana == undefined) {
        idSemana = null;
    }
    if (fechaTutoria == undefined || fechaTutoria == '') {
        fechaTutoria = null;
    }
    if (idTipoTutoria == undefined) {
        idTipoTutoria = null;
    }
    var idPeriodo = null; //Se asigna null porque solo se va a utilizar el criterio del MateriaPeriodo

    var parametros = "{idPeriodo:" + idPeriodo + ",idMateriaPeriodo:" + idMateriaPeriodo + ", idTutor:" + idTutor + ", idSemana:" + idSemana + ", fechaTutoria:" + JSON.stringify(fechaTutoria) + ", idTipoTutoria:" + idTipoTutoria  +  " }";

    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerTutorias',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                //$('#ddlTutoria').append("<option value='null' selected>Seleccionar tutoría...</option>");

                //$.each(data.ObjetoRespuesta, function (index, value) {
                //    $('#ddlTutoria').append('<option value="' + value["Identificador"] + '">' + value["Texto"] + '</option>');
                //});
                ddlTutoriaInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlTutoriaInstancia);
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

$('#dtpFechaTutoria').on('change', function () {
    var fechaTutoria = $('#dtpFechaTutoria').val();
    var idPeriodo = $('#ddlPeriodo').find(":selected").val();

    //Deshabilitar campos dependientes
    DeshabilitarChoices(ddlSemanaInstancia);
    DeshabilitarChoices(ddlTutoriaInstancia);

    //Limpiar campos dependientes
    ddlSemanaInstancia.clearStore();
    ddlTutoriaInstancia.clearStore();
    CargarTablaVacia();

    //Cargar campos dependientes
    if (fechaTutoria != undefined && fechaTutoria != '') {
        CargarSemanas(idPeriodo);
        SeleccionarSemanaPorFecha(fechaTutoria);
    }
});
function CargarSemanas(idPeriodo) {
    $.LoadingOverlay("show");

    var parametros = "{idPeriodo:" + idPeriodo + " }";

    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerSemanas',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                //$('#ddlSemana').append("<option value='null' selected>Seleccionar semana...</option>");

                //$.each(data.ObjetoRespuesta, function (index, value) {
                //    $('#ddlSemana').append('<option value="' + value["Identificador"] + '">' + value["Texto"] + '</option>');
                //});
                ddlSemanaInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlSemanaInstancia);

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

$('#ddlTutoria').on('change', function () {
    var idTutoria = $('#ddlTutoria').find(":selected").val();

    //Cargar campos dependientes
    if (idTutoria > 0) {
        CargarTutoria(idTutoria);
        CargarEstudiantesTutoria(idTutoria);
    }
    else {
        LimpiarTipoTutoriaSeleccionada();
        $('#dtpFechaTutoria').val('');
        LimpiarSemanaSeleccionada();
        CargarTablaVacia();
    }
});

function SeleccionarSemanaPorFecha(fechaTutoria) {
    $.LoadingOverlay("show");

    var parametros = "{fechaTutoria:" + JSON.stringify(fechaTutoria) + " }";

    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerSemanaPorFecha',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {

                if (data.ObjetoRespuesta != null && data.ObjetoRespuesta.length > 0) {
                    //$('#ddlSemana').val(data.ObjetoRespuesta[0].ID_Semana);
                    ddlSemanaInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_Semana);
                }
                else {
                    ddlSemanaInstancia.removeActiveItems();
                }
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

function CargarTutoria(idTutoria) {
    $.LoadingOverlay("show");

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
                    $('#dtpFechaTutoria').val(FormatearFecha(data.ObjetoRespuesta[0].FechaTutoria));
                    ddlSemanaInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_Semana);
                    ddlTipoTutoriaInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_TipoTutoria);
                }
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

function CargarEstudiantesTutoria(idTutoria) {
    $.LoadingOverlay("show");

    if (idTutoria == undefined || idTutoria == null) {
        MostrarWarningError('Error', '¡Debe seleccionarse una tutoría antes de obtener su información!');
        return;
    }

    var parametros = "{idTutoria:" + idTutoria + " }";

    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerAsistenciaPorTutoria',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                //$('#ddlTutoria').append("<option value='null' selected>Seleccionar tutoría...</option>");

                //$.each(data.ObjetoRespuesta, function (index, value) {
                //    $('#ddlTutoria').append('<option value="' + value["Identificador"] + '">' + value["Texto"] + '</option>');
                //});

                if (data.ObjetoRespuesta != null && data.ObjetoRespuesta.length > 0) {
                    CargaDatosTabla(data.ObjetoRespuesta, ColumnasTablaAsistenciaTutoria, 'tablaAsistenciaTutoria', true);
                }
                else {
                    CargaDatosTabla([], ColumnasTablaAsistenciaTutoria, 'tablaAsistenciaTutoria', true);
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

function LimpiarSemanaSeleccionada() {
    ddlSemanaInstancia.removeActiveItems();
    $('#ddlSemana').val('');
}

function LimpiarTipoTutoriaSeleccionada() {
    ddlTipoTutoriaInstancia.removeActiveItems();
    $('#ddlTipoTutoria').val('');
}

function ColumnasTablaAsistenciaTutoria() {
    var arrColumnas = [
        { "field": "BTN", "title": "Acciones", "visible": true, "events": window.operateEvents, formatter: operateFormatterRegistros },
        { "field": "ID_EstudianteTutoria", "title": "ID", "visible": false, "sortable": false, formatter: NumToStringFormatter },
        //{ "field": "ID_Estudiante", "title": "ID_Estudiante", "visible": false, "sortable": false, formatter:NumToStringFormatter },
        { "field": "Carnet", "title": "Carné", "visible": true, "sortable": true, formatter: NumToStringFormatter },
        { "field": "Nombre", "title": "Nombre", "visible": true, "sortable": true },
        //{ "field": "ID_Departamento", "title": "ID_Departamento", "visible": false, "sortable": false, formatter:NumToStringFormatter },
        { "field": "CodDepartamento", "title": "Departamento", "visible": true, "sortable": true },
        //{ "field": "ID_MateriaPeriodo", "title": "ID_MateriaPeriodo", "visible": false, "sortable": false, formatter:NumToStringFormatter },
        //{ "field": "ID_Materia", "title": "ID_Materia", "visible": false, "sortable": false, formatter:NumToStringFormatter },
        { "field": "CodMateria", "title": "Código", "visible": true, "sortable": true },
        { "field": "MateriaDsc", "title": "Curso", "visible": true, "sortable": true },
        //{ "field": "ID_Sede", "title": "ID_Sede", "visible": false, "sortable": false, formatter:NumToStringFormatter },
        { "field": "CodSede", "title": "Campus o Centro", "visible": true, "sortable": true },
        //{ "field": "ID_EstadoTutoria", "title": "ID_EstadoTutoria", "visible": false, "sortable": false, formatter:NumToStringFormatter },
        { "field": "Estado", "title": "Estado", "visible": true, "sortable": true },
        { "field": "FechaTutoria", "title": "Fecha tutoria", "visible": false, "sortable": true, formatter:FechaFormatter },
        //{ "field": "ID_Tutor", "title": "ID_Tutor", "visible": false, "sortable": false, formatter:NumToStringFormatter },
        //{ "field": "ID_Tutoria", "title": "ID_Tutoria", "visible": false, "sortable": false, formatter:NumToStringFormatter },
        //{ "field": "ID_TipoTutoria", "title": "ID_TipoTutoria", "visible": false, "sortable": false, formatter: NumToStringFormatter },
        { "field": "TipoTutoria", "title": "Tipo tutoría", "visible": false, "sortable": true },
        { "field": "Tutor", "title": "Persona tutora", "visible": false, "sortable": true },
    ];

    return arrColumnas;
};

function operateFormatterRegistros(value, row, index) {
    var nombreEstudiante = row.Nombre || '';
        return [
            '<button class="btn btn-primary btn-primary-TEC btnEditarSolicitud" style="margin:2px" aria-label="Editar registro de ' + nombreEstudiante + '">',
            '<i class="bi bi-pencil" aria-hidden="true"></i>',
            '<span class="visually-hidden">Editar</span>',
            '</button>',
            '<button class="btn btn-danger btn-danger-TEC btnEliminarSolicitud" style="margin:2px" aria-label="Borrar registro de ' + nombreEstudiante + '">',
            '<i class="bi bi-trash" aria-hidden="true"></i>',
            '<span class="visually-hidden">Borrar</span>',
            '</button>'
        ].join('')
}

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

window.operateEvents = {
    'click .btnEditarSolicitud': function (e, value, row, index) {
        $.LoadingOverlay("show");
        var idTutoria = $("#ddlTutoria").find(":selected").val();

        var parametros = "{IdEstudianteTutoria:" + row.ID_EstudianteTutoria + ", idTutoria:" + idTutoria + ", esRegresar:" + true + "}";

        $.ajax({
            url: rootDirImage + 'RegistroTutoria/AsignarRegistroTutoria',
            dataType: 'json',
            type: 'POST',
            contentType: 'application/json',
            data: parametros,
            processData: false,
            async: false,
            success: function (data, textStatus, jQxhr) {
                if (data.CodigoRespuesta == 0) {
                    $.LoadingOverlay("hide");

                    window.location = rootDirImage + "RegistroTutoria/EditarRegistroTutoria";
                }
                else {
                    $.LoadingOverlay("hide");

                    if (data.CodigoRespuesta == -50) {
                        MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
                        window.location = rootDirImage + "Login/CerrarSesion";
                    }
                    else {
                        MostrarWarningError('Error', '¡Ocurrió un error al intentar editar el registro de la tutoría, intente más tarde!');
                    }
                }
            },
            error: function (jqXhr, textStatus, errorThrown) {
                $.LoadingOverlay("hide");

                MostrarWarningError('Error', '¡Ocurrió un error al intentar editar el registro de la tutoría, intente más tarde!');
            }
        });
    },
    'click .btnEliminarSolicitud': function (e, value, row, index) {
        ConfirmarBorrarEstudianteTutoria(row);
    },
}

function CrearTutoria() {
    var idTipoTutoria = $("#ddlTipoTutoria").find(":selected").val();
    var idSemana = $("#ddlSemana").find(":selected").val();
    var idMateriaPeriodo = $("#ddlCurso").find(":selected").val();
    var idTutor = $("#ddlTutor").find(":selected").val();
    var fechaTutoria = $("#dtpFechaTutoria").val();

    if (fechaTutoria == undefined || fechaTutoria == '') {
        fechaTutoria = null;
    }

    if (idTipoTutoria > 0 && idSemana > 0 && idMateriaPeriodo > 0 && idTutor > 0 && fechaTutoria != null) {
        var parametros = "{idTipoTutoria:" + idTipoTutoria + ", idSemana:" + idSemana + ", idMateriaPeriodo:" + idMateriaPeriodo + ", idTutor:" + idTutor + ", fechaTutoria:" + JSON.stringify(fechaTutoria) + " }";
        $.ajax({
            url: rootDirImage + 'RegistroTutoria/CrearTutoria',
            dataType: 'json',
            type: 'POST',
            contentType: 'application/json',
            data: parametros,
            processData: false,
            async: false,
            success: function (data, textStatus, jQxhr) {
                if (data.CodigoRespuesta == 0) {
                    let mensaje = 'Tutoría creada exitosamente con el número: ' + data.ObjetoRespuesta;
                    MostrarMensajeExito('Éxito', mensaje);
                    ddlTutoriaInstancia.setChoices(
                        [
                            { Identificador: data.ObjetoRespuesta, Texto: data.ObjetoRespuesta },
                        ],
                        'Identificador',
                        'Texto',
                        false);
                    ddlTutoriaInstancia.setChoiceByValue(data.ObjetoRespuesta);
                    HabilitarChoices(ddlTutoriaInstancia);
                    CargaDatosTabla([], ColumnasTablaAsistenciaTutoria, 'tablaAsistenciaTutoria', true);
                    $.LoadingOverlay("hide");
                }
                else {
                    $.LoadingOverlay("hide");
                    MostrarWarningError('Error', 'Ocurrió un error al intentar crear la tutoría');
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

$("#btnCrearTutoria").on('click', function () {
    ConfirmarCrearTutoria();
});

function BorrarTutoria() {
    $.LoadingOverlay("show");

    var idTutoria = $("#ddlTutoria").find(":selected").val();

    var fechaTutoria = $('#dtpFechaTutoria').val();
    var idMateriaPeriodo = $('#ddlCurso').find(":selected").val();
    var idTutor = $('#ddlTutor').find(":selected").val();
    var idSemana = $('#ddlSemana').find(":selected").val();
    var idTipoTutoria = $('#ddlTipoTutoria').find(":selected").val();

    if (idTutoria > 0 ) {
        var parametros = "{idTutoria:" + idTutoria + " }";
        $.ajax({
            url: rootDirImage + 'RegistroTutoria/BorrarTutoria',
            dataType: 'json',
            type: 'POST',
            contentType: 'application/json',
            data: parametros,
            processData: false,
            async: false,
            success: function (data, textStatus, jQxhr) {
                if (data.CodigoRespuesta == 0) {
                    let mensaje = 'La tutoría ' + idTutoria + ' fue borrada exitosamente';
                    MostrarMensajeExito('Éxito', mensaje);
                    ddlTutoriaInstancia.clearStore();
                    CargarTablaVacia();
                    if (idMateriaPeriodo > 0 && idTutor > 0) {
                        CargarTutorias(idMateriaPeriodo, idTutor, idSemana, fechaTutoria, idTipoTutoria);
                    }

                    $.LoadingOverlay("hide");
                }
                else {
                    $.LoadingOverlay("hide");
                    if (data.CodigoRespuesta == -2) {
                        MostrarWarningError('Error', data.MensajeRespuesta);
                    }
                    else {
                        MostrarWarningError('Error', 'Ocurrió un error al intentar borrar la tutoría');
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

        MostrarWarningError('Error', '¡Debe seleccionar la tutoría que desea borrar!');
    }
}

$("#btnBorrarTutoria").on('click', function () {
    var idTutoria = $("#ddlTutoria").find(":selected").val();
    if (idTutoria > 0) {
        ConfirmarBorradoTutoria();
    }
    else {

        MostrarWarningError('Error', '¡Debe seleccionar la tutoría que desea borrar!');
    }
});

function ConfirmarBorradoTutoria() {
    var idTutoria = $("#ddlTutoria").find(":selected").val();
    let mensaje = 'Se eliminará la tutoría número: ' + idTutoria + '. ¿Desea continuar?';
    $('#popConfirmacionAccionTutoria').modal('show');
    $('#popConfirmacionAccionTutoria .modal-title').html('Confirmación de borrado');
    $('#popConfirmacionAccionTutoria .popMensaje').html(mensaje);
    $('#popConfirmacionAccionTutoria .popAccion').html('0');//0: Borrado de tutoría
}

function ConfirmarCrearTutoria() {
    var idTipoTutoria = $("#ddlTipoTutoria").find(":selected").val();
    var idSemana = $("#ddlSemana").find(":selected").val();
    var idMateriaPeriodo = $("#ddlCurso").find(":selected").val();
    var idTutor = $("#ddlTutor").find(":selected").val();
    var fechaTutoria = $("#dtpFechaTutoria").val();

    if (fechaTutoria == undefined || fechaTutoria == '') {
        fechaTutoria = null;
    }

    if (idTipoTutoria > 0 && idSemana > 0 && idMateriaPeriodo > 0 && idTutor > 0 && fechaTutoria != null) {

        let mensaje = 'Se creará una nueva tutoría con la siguiente información:' +
                      '</br>Curso: ' + $('#ddlCurso').find(":selected").text() +
                      '</br>Tipo: ' + $('#ddlTipoTutoria').find(":selected").text() +
                      '</br>Impartida por: ' + $('#ddlTutor').find(":selected").text() +
                      '</br>Fecha: ' + $('#dtpFechaTutoria').val() +
                      '</br>¿Desea continuar?';
        $('#popConfirmacionAccionTutoria').modal('show');
        $('#popConfirmacionAccionTutoria .modal-title').html('Confirmación de creación');
        $('#popConfirmacionAccionTutoria .popMensaje').html(mensaje);
        $('#popConfirmacionAccionTutoria .popAccion').html('1');//1: Creación de tutoría
    }
    else {

        MostrarWarningError('Error', '¡Falta información en alguno de los siguientes campos: Tipo Tutoría, Semana, Curso, Persona tutora, Fecha tutoría!');
    }
}

function ConfirmarBorrarEstudianteTutoria(row) {
    var idTipoTutoria = $("#ddlTipoTutoria").find(":selected").val();
    var idSemana = $("#ddlSemana").find(":selected").val();
    var idMateriaPeriodo = $("#ddlCurso").find(":selected").val();
    var idTutor = $("#ddlTutor").find(":selected").val();
    var fechaTutoria = $("#dtpFechaTutoria").val();

    if (fechaTutoria == undefined || fechaTutoria == '') {
        fechaTutoria = null;
    }

    if (row != null) {
        let mensaje = 'Se eliminará el registro de asistencia a tutoría con la siguiente información:' +
            '</br>Número: ' + row.ID_EstudianteTutoria +
            '</br>Estudiante: ' + row.Carnet +' - ' + row.Nombre +
            '</br>Curso: ' + row.CodMateria + ' - ' + row.MateriaDsc +
            '</br>Estado: ' + row.Estado +
            '</br>¿Desea continuar?';
        $('#popConfirmacionAccionTutoria').modal('show');
        $('#popConfirmacionAccionTutoria .modal-title').html('Confirmación de borrado');
        $('#popConfirmacionAccionTutoria .popMensaje').html(mensaje);
        $('#popConfirmacionAccionTutoria .popAccion').html('2');//2: Borrado de estudiante tutoría
        $('#popConfirmacionAccionTutoria .popId').html(row.ID_EstudianteTutoria);
    }
    else {

        MostrarWarningError('Error', '¡No se pudo determinar la fila a borrar!');
    }
}
$("#btnConfirmarAccion").on('click', function () {
    let accion = $('#popConfirmacionAccionTutoria .popAccion').html();
    LimpiarFocus();
    $(this).closest('.modal').modal('hide');
    if (accion == '0') {
        BorrarTutoria();
    }
    else if (accion == 1) {
        CrearTutoria();
    }
    else if (accion == 2) {
        let id = $('#popConfirmacionAccionTutoria .popId').html();
        BorrarEstudianteTutoria(id);
    }
    else {
        MostrarWarningError('Error interno', 'No se pudo determinar la acción a realizar con la tutoría')
    }
});

$("#btnRegistrarAsistencia").on('click', function () {
    var idTutoria = $("#ddlTutoria").find(":selected").val();
    if (idTutoria > 0) {
        if (AsignarTutoria(idTutoria, true)) {
            window.location = "agregarEstudiante/Agregar%20persona%20estudiante%20-%20Sistema%20de%20Tutor%C3%ADas%20Estudiantiles%20-%20DOP.htm";
        }
    }
    else {
        MostrarWarningError('Error', '¡Debe seleccionar la tutoría a la que se le agregará la asistencia!');
    }
});

$("#btnEditarTutoria").on('click', function () {
    var idTutoria = $("#ddlTutoria").find(":selected").val();
    if (idTutoria > 0) {
        if (AsignarTutoria(idTutoria, true)) {
            window.location = rootDirImage + "RegistroTutoria/EditarTutoria";
        }
    }
    else {
        MostrarWarningError('Error', '¡Debe seleccionar la tutoría que se editará!');
    }
});

function RecargarTutoria(idTutoria) {
    $.LoadingOverlay("show");
    
    if (idTutoria != '') {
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
                        const event = new Event('change', { bubbles: true });

                        ddlPeriodoInstancia.refresh(ddlPeriodoCtrl, false, false);
                        ddlPeriodoInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_Periodo.toString());                        
                        ddlPeriodoCtrl.dispatchEvent(event);
                       
                        ddlSedeInstancia.refresh(ddlSedeCtrl, false, false);
                        ddlSedeInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_Sede.toString());                        
                        ddlSedeCtrl.dispatchEvent(event);

                        ddlDepartamentoInstancia.refresh(ddlDepartamentoCtrl, false, false);
                        ddlDepartamentoInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_Departamento.toString());
                        ddlDepartamentoCtrl.dispatchEvent(event);

                        ddlCursoInstancia.refresh(ddlCursoCtrl, false, false);
                        ddlCursoInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_MateriaPeriodo.toString());
                        ddlCursoCtrl.dispatchEvent(event);

                        ddlTutorInstancia.refresh(ddlTutorCtrl, false, false);
                        ddlTutorInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_Tutor.toString());
                        ddlTutorCtrl.dispatchEvent(event);                        
                        
                        //ddlTipoTutoriaInstancia.refresh(ddlTipoTutoriaCtrl, false, false);
                        //ddlTipoTutoriaInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_TipoTutoria.toString());
                        ddlTipoTutoriaInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_TipoTutoria);
                        $('#dtpFechaTutoria').prop('disabled', false);

                        CargarSemanas(data.ObjetoRespuesta[0].ID_Periodo);
                        //ddlSemanaInstancia.refresh(ddlSemanaCtrl, false, false);
                        //ddlSemanaInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_Semana.toString());
                        ddlSemanaInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_Semana)

                        ddlTutoriaInstancia.refresh(ddlTutoriaCtrl, false, false);
                        ddlTutoriaInstancia.setChoiceByValue(data.ObjetoRespuesta[0].ID_Tutoria.toString());
                        ddlTutoriaCtrl.dispatchEvent(event);

                        DesasignarRegistroTutoria();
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
    //else no se hace nada porque no hay tutoría que recargar
}

function BorrarEstudianteTutoria(idEstudianteTutoria) {
        
    $.LoadingOverlay("show");
    var idTutoria = $('#ddlTutoria').find(":selected").val();

    if (idEstudianteTutoria > 0) {
        var parametros = "{idEstudianteTutoria:" + idEstudianteTutoria + " }";
        $.ajax({
            url: rootDirImage + 'RegistroTutoria/BorrarEstudianteTutoria',
            dataType: 'json',
            type: 'POST',
            contentType: 'application/json',
            data: parametros,
            processData: false,
            async: false,
            success: function (data, textStatus, jQxhr) {
                if (data.CodigoRespuesta == 0) {
                    let mensaje = 'El registro de asistencia ' + idEstudianteTutoria + ' de la tutoría ' + idTutoria + ' fue borrado exitosamente';
                    MostrarMensajeExito('Éxito', mensaje);
                    CargarEstudiantesTutoria(idTutoria);
                    $.LoadingOverlay("hide");
                }
                else {
                    $.LoadingOverlay("hide");
                    if (data.CodigoRespuesta == -2) {
                        MostrarWarningError('Error', data.MensajeRespuesta);
                    }
                    else {
                        MostrarWarningError('Error', 'Ocurrió un error al intentar borrar el registro de asistencia a la tutoría');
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

        MostrarWarningError('Error', '¡Debe seleccionar el registro de la tutoría que desea borrar!');
    }
}