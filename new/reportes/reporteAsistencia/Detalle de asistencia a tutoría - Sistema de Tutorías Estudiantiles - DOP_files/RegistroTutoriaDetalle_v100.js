//Declara variables para manejo de los selectores de la pantalla
const ddlPeriodoCtrl = document.querySelector('#ddlPeriodo');
let ddlPeriodoInstancia;

const ddlTutoriaCtrl = document.querySelector('#ddlTutoria');
let ddlTutoriaInstancia;

const ddlTipoTutoriaCtrl = document.querySelector('#ddlTipoTutoria');
let ddlTipoTutoriaInstancia;

const ddlTutorCtrl = document.querySelector('#ddlTutor');
let ddlTutorInstancia;

const ddlDepartamentoTutoriaCtrl = document.querySelector('#ddlDepartamentoTutoria');
let ddlDepartamentoTutoriaInstancia;

const ddlMateriaTutoriaCtrl = document.querySelector('#ddlMateriaTutoria');
let ddlMateriaTutoriaInstancia;

const ddlSedeTutoriaCtrl = document.querySelector('#ddlSedeTutoria');
let ddlSedeTutoriaInstancia;

const ddlSemanaCtrl = document.querySelector('#ddlSemana');
let ddlSemanaInstancia;

const ddlEstudianteCtrl = document.querySelector('#ddlEstudiante');
let ddlEstudianteInstancia;

const ddlIndSexoCtrl = document.querySelector('#ddlIndSexo');
let ddlIndSexoInstancia;

const ddlSedeEstudianteCtrl = document.querySelector('#ddlSedeEstudiante');
let ddlSedeEstudianteInstancia;

const ddlDepartamentoEstudianteCtrl = document.querySelector('#ddlDepartamentoEstudiante');
let ddlDepartamentoEstudianteInstancia;

const ddlEstadoTutoriaCtrl = document.querySelector('#ddlEstadoTutoria');
let ddlEstadoTutoriaInstancia;

const ddlSedeRegistradaCtrl = document.querySelector('#ddlSedeRegistrada');
let ddlSedeRegistradaInstancia;



$(document).ready(function () {
    //Carga la imagen de cargando
    $.LoadingOverlaySetup({ image: rootDirImage + "/Content/img/anim_tec.gif", maxSize: "128px", minSize: "75px", resizeInterval: 0, size: "100%" });

    $.LoadingOverlay("show");

    ConfigurarSelectores();
    CargarPeriodos();    
    CargarEstadosTutoria();
    CargarCampusCentros();
    CargarTiposTutoria(null);    
    CargarIndicadoresSexo();
    CargarTablaVacia();

    // Ensure scrollable table bodies are keyboard-focusable for accessibility
    try {
        function makeScrollableBodiesFocusable() {
            // Add tabindex, role and aria-label to existing elements
            $('.fixed-table-body, #scroll-wrap .table-responsive').each(function () {
                var $el = $(this);
                if (!$el.attr('tabindex')) {
                    $el.attr('tabindex', '0');
                }
                if (!$el.attr('role')) {
                    $el.attr('role', 'region');
                }
                if (!$el.attr('aria-label')) {
                    $el.attr('aria-label', 'Scrollable table body');
                }
            });
        }
        makeScrollableBodiesFocusable();
        // Watch for dynamically added elements (bootstrap-table may render .fixed-table-body later)
        var observer = new MutationObserver(function (mutations) {
            mutations.forEach(function (m) {
                if (m.addedNodes && m.addedNodes.length > 0) {
                    makeScrollableBodiesFocusable();
                }
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });
    } catch (e) {
        console.warn('Accessibility: could not set tabindex on scrollable elements', e);
    }

     $.LoadingOverlay("hide");
});
function CargarTablaVacia() {
    CargaDatosTabla([], ColumnasTablaRegistroTutoria, 'tablaRegistroTutoria', false);
}

function ConfigurarSelectores() {
    if (ddlPeriodoCtrl) {
        ddlPeriodoInstancia = InicializarChoices(ddlPeriodoInstancia, ddlPeriodoCtrl, false);
    }
    if (ddlTutoriaCtrl) {
        ddlTutoriaInstancia = InicializarChoices(ddlTutoriaInstancia, ddlTutoriaCtrl);
        DeshabilitarChoices(ddlTutoriaInstancia);
    }
    if (ddlTipoTutoriaCtrl) {
        ddlTipoTutoriaInstancia = InicializarChoices(ddlTipoTutoriaInstancia, ddlTipoTutoriaCtrl);
        DeshabilitarChoices(ddlTipoTutoriaInstancia);
    }
    if (ddlTutorCtrl) {
        ddlTutorInstancia = InicializarChoices(ddlTutorInstancia, ddlTutorCtrl);
        DeshabilitarChoices(ddlTutorInstancia);
    }
    if (ddlDepartamentoTutoriaCtrl) {
        ddlDepartamentoTutoriaInstancia = InicializarChoices(ddlDepartamentoTutoriaInstancia, ddlDepartamentoTutoriaCtrl);
        DeshabilitarChoices(ddlDepartamentoTutoriaInstancia);
    }
    if (ddlMateriaTutoriaCtrl) {
        ddlMateriaTutoriaInstancia = InicializarChoices(ddlMateriaTutoriaInstancia, ddlMateriaTutoriaCtrl);
        DeshabilitarChoices(ddlMateriaTutoriaInstancia);
    }
    if (ddlSedeTutoriaCtrl) {
        ddlSedeTutoriaInstancia = InicializarChoices(ddlSedeTutoriaInstancia, ddlSedeTutoriaCtrl);
        DeshabilitarChoices(ddlSedeTutoriaInstancia);
    }
    if (ddlSemanaCtrl) {
        ddlSemanaInstancia = InicializarChoices(ddlSemanaInstancia, ddlSemanaCtrl);
        DeshabilitarChoices(ddlSemanaInstancia);
    }
    if (ddlEstudianteCtrl) {
        ddlEstudianteInstancia = InicializarChoices(ddlEstudianteInstancia, ddlEstudianteCtrl);
        DeshabilitarChoices(ddlEstudianteInstancia);
    }
    if (ddlIndSexoCtrl) {
        ddlIndSexoInstancia = InicializarChoices(ddlIndSexoInstancia, ddlIndSexoCtrl);
        DeshabilitarChoices(ddlIndSexoInstancia);
    }
    if (ddlSedeEstudianteCtrl) {
        ddlSedeEstudianteInstancia = InicializarChoices(ddlSedeEstudianteInstancia, ddlSedeEstudianteCtrl);
        DeshabilitarChoices(ddlSedeEstudianteInstancia);
    }
    if (ddlDepartamentoEstudianteCtrl) {
        ddlDepartamentoEstudianteInstancia = InicializarChoices(ddlDepartamentoEstudianteInstancia, ddlDepartamentoEstudianteCtrl);
        DeshabilitarChoices(ddlDepartamentoEstudianteInstancia);
    }
    if (ddlEstadoTutoriaCtrl) {
        ddlEstadoTutoriaInstancia = InicializarChoices(ddlEstadoTutoriaInstancia, ddlEstadoTutoriaCtrl);
        DeshabilitarChoices(ddlEstadoTutoriaInstancia);
    }

    if (ddlSedeRegistradaCtrl) {
        ddlSedeRegistradaInstancia = InicializarChoices(ddlSedeRegistradaInstancia, ddlSedeRegistradaCtrl);
        DeshabilitarChoices(ddlSedeRegistradaInstancia);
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
    DeshabilitarChoices(ddlSemanaInstancia);
    DeshabilitarChoices(ddlTutoriaInstancia);
    DeshabilitarChoices(ddlTutorInstancia);
    DeshabilitarChoices(ddlDepartamentoTutoriaInstancia);
    DeshabilitarChoices(ddlMateriaTutoriaInstancia);
    DeshabilitarChoices(ddlEstudianteInstancia);
    DeshabilitarChoices(ddlDepartamentoEstudianteInstancia);

    //Limpiar campos dependientes
    ddlSemanaInstancia.clearStore();
    ddlTutoriaInstancia.clearStore();
    ddlTutorInstancia.clearStore();
    ddlDepartamentoTutoriaInstancia.clearStore();
    ddlMateriaTutoriaInstancia.clearStore();
    ddlEstudianteInstancia.clearStore();
    ddlDepartamentoEstudianteInstancia.clearStore();

    CargarTablaVacia();

    //Cargar campos dependientes
    if (idPeriodo > 0) {
        CargarSemanas(idPeriodo);       
        CargarEstudiantesMatricula(idPeriodo, null, null)
        CargarTutores(idPeriodo, null);        
        CargarTutorias(idPeriodo, null, null, null, null, null);        
        CargarDepartamentosMatricula(null, idPeriodo);        
        CargarDepartamentosEstudiantes();        
        CargarCursos(idPeriodo, null, null)         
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
                ddlSedeEstudianteInstancia.setChoices(data.ObjetoRespuesta, 'ID_Sede', 'Descripcion', true);
                ddlSedeRegistradaInstancia.setChoices(data.ObjetoRespuesta, 'ID_Sede', 'Descripcion', true);
                HabilitarChoices(ddlSedeTutoriaInstancia);
                HabilitarChoices(ddlSedeEstudianteInstancia);
                HabilitarChoices(ddlSedeRegistradaInstancia);
                LimpiarSeleccionChoices(ddlSedeTutoriaInstancia, '#ddlSedeTutoria');
                LimpiarSeleccionChoices(ddlSedeEstudianteInstancia, '#ddlSedeEstudiante');
                LimpiarSeleccionChoices(ddlSedeRegistradaInstancia, '#ddlSedeRegistrada');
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
function CargarEstadosTutoria() {
    $.LoadingOverlay("show");

    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerListadoEstadosTutoria',
        dataType: 'json',
        type: 'GET',
        contentType: 'application/json',
        data: {},
        processData: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                ddlEstadoTutoriaInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlEstadoTutoriaInstancia);
                LimpiarSeleccionChoices(ddlEstadoTutoriaInstancia, '#ddlEstadoTutoria');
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
function CargarEstudiantesMatricula(idPeriodo, idSede, idMateria) {
    $.LoadingOverlay("show");

    if (idPeriodo == undefined || idPeriodo == null) {
        idPeriodo = $('#ddlPeriodo').find(":selected").val();
    }

    if (idSede == undefined) {
        idSede = null;
    }

    if (idMateria == undefined) {
        idMateria = null;
    }
    var parametros = "{idPeriodo:" + idPeriodo + ", idSede:" + idSede + ", idMateria:" + idMateria + " }";

    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerEstudianteMatriculaTutoriaPeriodo',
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
                    HabilitarChoices(ddlEstudianteInstancia);
                    LimpiarSeleccionChoices(ddlEstudianteInstancia, '#ddlEstudiante');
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
function CargarDepartamentosEstudiantes() {
    $.LoadingOverlay("show");

    var filtros = {
        EsActivo : true
    }

    var parametros = '{ "filtros":' + JSON.stringify(filtros) + '}';

    
    $.ajax({
        url: rootDirImage + 'Consultas/ObtenerDepartamentosEstudiantes',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                ddlDepartamentoEstudianteInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlDepartamentoEstudianteInstancia);
                LimpiarSeleccionChoices(ddlDepartamentoEstudianteInstancia, '#ddlDepartamentoEstudiante');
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
function CargarIndicadoresSexo() {
    $.LoadingOverlay("show");

    var parametros = null;

    $.ajax({
        url: rootDirImage + 'Consultas/ObtenerListadoIndicadorSexo',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                ddlIndSexoInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlIndSexoInstancia);
                LimpiarSeleccionChoices(ddlIndSexoInstancia, '#ddlIndSexo');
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
function CargarTutores(idPeriodo, idMateriaPeriodo) {
    $.LoadingOverlay("show");

    var parametros = "{idPeriodo:" + idPeriodo + ", idMateriaPeriodo:" + idMateriaPeriodo + " }";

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
                ddlTutorInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlTutorInstancia);
                LimpiarSeleccionChoices(ddlTutorInstancia, '#ddlTutor');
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
function CargarTutorias(idPeriodo, idMateriaPeriodo, idTutor, idSemana, fechaTutoria, idTipoTutoria) {
    $.LoadingOverlay("show");

    if (idMateriaPeriodo == undefined) {
        idMateriaPeriodo = null;
    }
    if (idTutor == undefined) {
        idTutor = null;
    }
    if (idSemana == undefined) {
        idSemana = null;
    }
    if (fechaTutoria == undefined || fechaTutoria == '') {
        fechaTutoria = null;
    }
    if (idTipoTutoria == undefined) {
        idTipoTutoria = null;
    }
    var parametros = "{idPeriodo:" + idPeriodo + ", idMateriaPeriodo:" + idMateriaPeriodo + ", idTutor:" + idTutor + ", idSemana:" + idSemana + ", fechaTutoria:" + JSON.stringify(fechaTutoria) + ", idTipoTutoria:" + idTipoTutoria + " }";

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
                ddlTutoriaInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlTutoriaInstancia);
                LimpiarSeleccionChoices(ddlTutoriaInstancia, '#ddlTutoria');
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
                ddlSemanaInstancia.setChoices(data.ObjetoRespuesta, 'Identificador', 'Texto', true);
                HabilitarChoices(ddlSemanaInstancia);
                LimpiarSeleccionChoices(ddlSemanaInstancia, '#ddlSemana');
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
function FiltrarTutorias() {
    var idPeriodo = $('#ddlPeriodo').find(":selected").val();

    var idMateriaPeriodo = null; // $('#ddlMateriaTutoria').find(":selected").val(); se envía nulo porque el selector es llenado con IdMateria y no con IdMateriaPeriodo

    var idTutor = $('#ddlTutor').find(":selected").val();;

    var idSemana = $('#ddlSemana').find(":selected").val();

    var fechaTutoria = null; //no existe el campo en el formulario, entonces se asigna null

    var idTipoTutoria = $('#ddlTipoTutoria').find(":selected").val();

    if (idPeriodo > 0) {
        if (idTutor == undefined) {
            idTutor = null;
        }
        if (idSemana == undefined) {
            idSemana = null;
        }
        if (idTipoTutoria == undefined) {
            idTipoTutoria = null;
        }
        //Deshabilitar campos dependientes
        DeshabilitarChoices(ddlTutoriaInstancia);
        //Limpiar campos dependientes
        ddlTutoriaInstancia.clearStore();
        CargarTutorias(idPeriodo, idMateriaPeriodo, idTutor, idSemana, fechaTutoria, idTipoTutoria);
    }

}

$('#ddlSemana').on('change', function () {
    FiltrarTutorias();
});

$('#ddlTipoTutoria').on('change', function () {
    FiltrarTutorias();
});

$('#ddlTutor').on('change', function () {
    FiltrarTutorias();
});

function FiltrarEstudiantes() {
    var idPeriodo = $('#ddlPeriodo').find(":selected").val();

    var idMateria = $('#ddlMateriaTutoria').find(":selected").val(); 

    var idSede = $('#ddlSedeTutoria').find(":selected").val();;

    if (idPeriodo > 0) {
        if (idMateria == undefined) {
            idMateria = null;
        }
        if (idSede == undefined) {
            idSede = null;
        }

        //Deshabilitar campos dependientes
        DeshabilitarChoices(ddlEstudianteInstancia);
        //Limpiar campos dependientes
        ddlEstudianteInstancia.clearStore();
        CargarEstudiantesMatricula(idPeriodo, idSede, idMateria) 
    }
}

$('#ddlMateriaTutoria').on('change', function () {
    FiltrarEstudiantes();
});

$('#ddlSedeTutoria').on('change', function () {
    var idSede = $('#ddlSedeTutoria').find(":selected").val();;

    if (idSede == undefined) {
        idSede = null;
    }

    //Deshabilitar campos dependientes
    DeshabilitarChoices(ddlDepartamentoTutoriaInstancia);
    DeshabilitarChoices(ddlMateriaTutoriaInstancia);
    DeshabilitarChoices(ddlEstudianteInstancia);

    FiltrarEstudiantes();
    CargarDepartamentosMatricula(idSede, idPeriodo);
});

function CargarRegistroTutoriaDetalle() {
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
        ID_Tutoria: $('#ddlTutoria').find(":selected").val(),
        ID_TipoTutoria: $('#ddlTipoTutoria').find(":selected").val(),
        ID_EstudianteTutor: $('#ddlTutor').find(":selected").val(),
        ID_DepartamentoTutoria: $('#ddlDepartamentoTutoria').find(":selected").val(),
        CodigoMateriaTutoria: codigo,
        ID_SedeTutoria: $('#ddlSedeTutoria').find(":selected").val(),
        ID_Semana: $('#ddlSemana').find(":selected").val(),
        ID_Estudiante: $('#ddlEstudiante').find(":selected").val(),
        IndSexo: $('#ddlIndSexo').find(":selected").val(),
        ID_SedeEstudiante: $('#ddlSedeEstudiante').find(":selected").val(),
        ID_DepartamentoEstudiante: $('#ddlDepartamentoEstudiante').find(":selected").val(),
        ID_EstadoTutoria: $('#ddlEstadoTutoria').find(":selected").val(),
        ID_SedeRegistrada: $('#ddlSedeRegistrada').find(":selected").val()
    }



    var parametros = '{ "filtros":' + JSON.stringify(filtrosReporte) + '}';

    $.ajax({
        url: rootDirImage + 'Consultas/ObtenerRegistroTutoriaDetalle',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        data: parametros,
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                if (data.ObjetoRespuesta != null && data.ObjetoRespuesta.length > 0) {
                    CargaDatosTabla(data.ObjetoRespuesta, ColumnasTablaRegistroTutoria, 'tablaRegistroTutoria',false);
                }
                else {
                    CargaDatosTabla([], ColumnasTablaRegistroTutoria, 'tablaRegistroTutoria',false);
                }
                if (typeof llenarEncabezadosTabla === 'function') {
                    llenarEncabezadosTabla();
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
    CargarRegistroTutoriaDetalle();
});

$("#btnExportar").on('click', function () {
    var idTabla = "tablaRegistroTutoria";
    var tamanoPagina = 10;

    try {
        ExportarTablaExcel(idTabla, tamanoPagina, "Reporte Registro Tutoría Detalle")
    } catch (e) {
        MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
    }

});

function llenarEncabezadosTabla() {
    var cols = ColumnasTablaRegistroTutoria();
    $('#tablaRegistroTutoria thead th').each(function (i) {
        if ($(this).text().trim() === '' && cols[i] && cols[i].title) {
            $(this).text(cols[i].title);
        }
    });
}

function ColumnasTablaRegistroTutoria() {
    var arrColumnas = [
        { "field": "Periodo", "title": "Periodo", "visible": true, "sortable": true },
        { "field": "ID_Tutoria", "title": "Número tutoría", "visible": true, "sortable": true, formatter: NumToStringFormatter },
        { "field": "TipoTutoria", "title": "Tipo tutoría", "visible": true, "sortable": true },
        { "field": "CarnetTutor", "title": "Carnet tutor", "visible": true, "sortable": true, formatter: NumToStringFormatter },
        { "field": "Tutor", "title": "Persona Tutora", "visible": true, "sortable": true },
        { "field": "CodigoDepartamentoTutoria", "title": "Código departamento tutoría", "visible": true, "sortable": true },
        { "field": "CodigoMateriaTutoria", "title": "Código materia tutoría", "visible": true, "sortable": true },
        { "field": "MateriaTutoria", "title": "Materia tutoría", "visible": true, "sortable": true },
        { "field": "CodigoSedeTutoria", "title": "Campus o centro tutoría", "visible": true, "sortable": true },
        { "field": "NumeroSemana", "title": "Número semana", "visible": true, "sortable": true, formatter: NumToStringFormatter },
        { "field": "FechaTutoria", "title": "Fecha tutoria", "visible": true, "sortable": true/*, formatter: FechaFormatter*/ },
        { "field": "CreadoPor", "title": "Creada por", "visible": true, "sortable": true },
        { "field": "FechaCreacionTutoria", "title": "Fecha creacion tutoria", "visible": true, "sortable": true/*, formatter: FechaFormatter*/ },
        { "field": "CarnetEstudiante", "title": "Carnet estudiante", "visible": true, "sortable": true, formatter: NumToStringFormatter },
        { "field": "Estudiante", "title": "Estudiante", "visible": true, "sortable": true },
        { "field": "Email", "title": "Email", "visible": true, "sortable": true },
        { "field": "Sexo", "title": "Sexo", "visible": true, "sortable": true },
        { "field": "CodigoSedeEstudiante", "title": "Campus o centro estudiante", "visible": true, "sortable": true },
        { "field": "DepartamentoEstudiante", "title": "Departamento estudiante", "visible": true, "sortable": true },
        { "field": "EstadoAsistencia", "title": "Estado registro", "visible": true, "sortable": true },
        { "field": "CodigoMateriaRegistrada", "title": "Código materia registrada", "visible": true, "sortable": true },
        { "field": "MateriaRegistrada", "title": "Materia registrada", "visible": true, "sortable": true },
        { "field": "CodigoSedeRegistrada", "title": "Campus o centro registrado", "visible": true, "sortable": true },
        { "field": "RegistradaPor", "title": "Registrada por", "visible": true, "sortable": true },
        { "field": "FechaRegistroEstudiante", "title": "Fecha registro estudiante", "visible": true, "sortable": true/*, formatter: FechaFormatter*/ },
        { "field": "ActualizadoPor", "title": "Actualizada por", "visible": true, "sortable": true },
        { "field": "FechaUltimaActualizacion", "title": "Fecha última actualización", "visible": true, "sortable": true/*, formatter: FechaFormatter*/ },
    ];

    return arrColumnas;
};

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
