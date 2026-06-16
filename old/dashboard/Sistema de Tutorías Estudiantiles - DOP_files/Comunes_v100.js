//----------------------------------------------------------------------------
//Utilitarios para manejo de fecha
//----------------------------------------------------------------------------
/**
 * toma una fecha en formato string ("/Date milisegundos") y la devuelve como un yyyy-mm-dd o dd-mm-yyyy dependiendo del valor del par�metro esDiaPrimero
 * @param {any} fechaString fecha en formato string ("/Date milisegundos")
 * @param {*} esDiaPrimero booleano donde True es formato dd-mm-yyyy caso contrario es yyyy-mm-yy
 * @returns fecha en formato yyyy-mmy-dd
 */
function FormatearFecha(fechaString,esDiaPrimero) {
    var fechaFormateada = null;
    if (fechaString != null && fechaString != undefined) {
        // Extraer el valor del milisegundos
        const milisegundos = parseInt(fechaString.replace(/^\/Date\(|\)\/$/g, ""));
        //Crear la fecha a partir de los milisegundos obtenidos
        const fecha = new Date(milisegundos);
        //Extraer cada una de las partes de la fecha
        var dd = String(fecha.getDate()).padStart(2, '0');
        var mm = String(fecha.getMonth() + 1).padStart(2, '0');
        var yyyy = fecha.getFullYear();

        if (esDiaPrimero) {
            fechaFormateada = dd + '-' + mm + '-' + yyyy;
        }
        else {
            //concatenar la fecha en el formato requerido por el control
            fechaFormateada = yyyy + '-' + mm + '-' + dd;
        }
    }
    return fechaFormateada;
}

//----------------------------------------------------------------------------
//Utilitarios para manejo de bootstrapTable
//----------------------------------------------------------------------------
/**
 * Unifica la creaci�n de los objetos bootstrapTable de la aplicaci�n, puede enviarse las columnas que tendr� o no
 * @param {any} datos conjunto de datos que ser�n cargados en la tabla
 * @param {any} columnasTabla funci�n que contiene las columnas que ser�n parte de la tabla, es opcional
 * @param {any} idTabla id del DOM que corresponde a la tabla a incializar 
 * @param {*} muestraExportar valor bool para indicar si debe mostrar o no el bot�n de exportar
 */
function CargaDatosTabla(datos, columnasTabla, idTabla, muestraExportar) {
    //$('#' + idInput).bootstrapTable();

    if (datos == null) {
        datos = [];
    }

    $('#' + idTabla).bootstrapTable('destroy').bootstrapTable({
        locale: 'es-CR',
        showExport: muestraExportar,
        mobileResponsive: true,
        toolbar: "#toolbar",
        showToggle: true,
        showColumns: true,
        exportDataType: 'all',
        exportTypes: ['excel', 'pdf', 'csv', 'xlsx', 'png'], //['json', 'xml', 'txt']
        exportOptions: {
            "onCellHtmlData": "DoOnCellHtmlData", //Se pone esta opci�n para matener el contenido html en el export de datos
            "fileName": idTabla,
            pdfmake: {
                enabled: true,
                docDefinition: {
                    pageMargins: [20, 20, 20, 20]
                }
            }
        },
        columns: columnasTabla(),
        classes: "table table-bordered table-striped table-responsive",
        theadClasses: "thead-dark",
        data: datos,
        toggle: "table",
        pagination: true,
        pageSize: "10",
        pageList: "[10, 25, 50, ALL]",
        search: true,
        visibleSearch: true
    })
}

/**
 * Carga una tabla incluyendo la propiedad del toolbar
 * @param {any} datos conjunto de datos que ser�n cargados en la tabla
 * @param {any} columnasTabla  funci�n que contiene las columnas que ser�n parte de la tabla, es opcional
 * @param {any} idTabla id del DOM que corresponde a la tabla a incializar 
 * @param {any} idToolbar id del DOM que corresponde al toolbar la tabla a incializar 
 * @param {*} muestraExportar valor bool para indicar si debe mostrar o no el bot�n de exportar
 */
function CargaDatosTablaSimple(datos, columnasTabla, idTabla, idToolbar, muestraExportar) {
    $('#' + idTabla).bootstrapTable();

    var idToolbar_ = "";

    if (idToolbar != "") {
        idToolbar_ = "#" + idToolbar;
    }

    if (datos == null) {
        datos = [];
    }

    $('#' + idTabla).bootstrapTable('destroy').bootstrapTable({
        locale: 'es-CR',
        showExport: muestraExportar,
        mobileResponsive: true,
        toolbar: idToolbar_,
        showToggle: true,
        //showColumns: true,
        exportDataType: 'all',
        exportTypes: ['excel', 'pdf', 'csv'], //['json', 'xml', 'txt']
        exportOptions: {
            "onCellHtmlData": "DoOnCellHtmlData", //Se pone esta opci�n para matener el contenido html en el export de datos
            "fileName": idTabla
        },
        columns: columnasTabla(),
        classes: "table table-bordered table-striped table-responsive",
        theadClasses: "thead-dark",
        data: datos,
        toggle: "table",
        //pagination: true,
        //pageSize: "10",
        //pageList: "[10, 25, 50, ALL]",
        search: true,
        visibleSearch: true
    })
}

/**
 * Unifica la creaci�n de los objetos bootstrapTable de la aplicaci�n, puede enviarse las columnas que tendr� o no
 * @param {any} datos conjunto de datos que ser�n cargados en la tabla
 * @param {any} idTabla id del DOM que corresponde a la tabla a incializar
 * @param {any} columnasTabla funci�n que contiene las columnas que ser�n parte de la tabla, es opcional
 * @param {*} muestraExportar valor bool para indicar si debe mostrar o no el bot�n de exportar
 */
function CargaDatosTablaConFooter(datos, idTabla, columnasTabla, muestraExportar) {
    var cantParametros = 0;

    if (typeof datos !== "undefined") {
        cantParametros++;
    }

    if (typeof idTabla !== "undefined") {
        cantParametros++;
    }

    if (typeof columnasTabla !== "undefined") {
        cantParametros++;
    }


    if (cantParametros == 3) { //Se especifica una funci�n para definir las columnas de la tabla
        $('#' + idTabla).bootstrapTable();
        $('#' + idTabla).bootstrapTable('destroy').bootstrapTable({
            locale: 'es-CR',
            showExport: muestraExportar,
            mobileResponsive: true,
            toolbar: "#toolbar",
            showToggle: true,
            showColumns: true,
            showFooter: true,
            exportDataType: 'all',
            exportTypes: ['csv', 'txt', 'excel', 'pdf'],
            exportOptions: {
                "onCellHtmlData": "DoOnCellHtmlData", //Se pone esta opci�n para matener el contenido html en el export de datos
                "fileName": idTabla
            },
            columns: columnasTabla(),
            classes: "table table-bordered table-striped table-responsive",
            theadClasses: "thead-dark",
            data: datos,
            toggle: "table",
            pagination: false,
            pageSize: "10",
            pageList: "[ALL]",//"[10, 25, 50, ALL]",
            search: true,
            visibleSearch: true
        });
    }

    if (cantParametros == 2 && typeof columnasTabla === "undefined") { //No se especifica una funci�n para definir las columnas de la tabla
        $('#' + idTabla).bootstrapTable();
        $('#' + idTabla).bootstrapTable('destroy').bootstrapTable({
            locale: 'es-CR',
            showExport: true,
            mobileResponsive: true,
            toolbar: "#toolbar",
            showToggle: true,
            showColumns: true,
            showFooter: true,
            exportDataType: 'all',
            exportTypes: ['csv', 'txt', 'excel', 'pdf'],
            exportOptions: {
                "onCellHtmlData": "DoOnCellHtmlData", //Se pone esta opci�n para matener el contenido html en el export de datos
                "fileName": idTabla
            },
            classes: "table table-bordered table-striped table-responsive",
            theadClasses: "thead-dark",
            data: datos,
            toggle: "table",
            pagination: false,
            pageSize: "10",
            pageList: "[ALL]",//"[10, 25, 50, ALL]",
            search: true,
            visibleSearch: true
        });
    }
}
function ObternerInformacionVisible(idTabla) {
    //Obtiene el conjunto de datos completo de la tabla
    var informacionTabla = $('#' + idTabla).bootstrapTable('getData');

    //Obtiene las columnas visibles de la tabla
    var columnasVisibles = $('#' + idTabla).bootstrapTable('getVisibleColumns');

    //Obtiene el valor de la propiedad field de cada columna visible para luego
    //usarlo para filtrar el conjunto completo de datos
    var camposVisibles = columnasVisibles.map(function (columna) {
        return columna.field;
    });

    //Itera por el cunjunto completo de datos para generar uno nuevo que tiene solo las columnas visibles
    //basado en el arreglo de campos visibles.
    var informacionColumnasVisible = informacionTabla.map(function (row) {
        var filaTemporal = {};
        camposVisibles.forEach(function (field) {
            if (row.hasOwnProperty(field)) {
                filaTemporal[field] = row[field];
            }
        });
        return filaTemporal;
    });

    return informacionColumnasVisible;
}
function ObtieneTitulosVisibles(idTabla) {
    var titulosColumna = [];
    $('#' + idTabla + ' thead th').each(function () {
        var titulo = $(this).data('title');
        if (titulo) {
            titulosColumna.push(titulo);
        }
    });

    return titulosColumna;
    /*
   //Esta soluci�n para obtener el t�tulo de las columnas funciona solo si se ingresa un subnivel m�s
   var $table = $('#' + idTabla);

   // Obtiene la instancia del Bootstrap-Table
   var bootstrapTableInstance = $table.data('bootstrap.table');

   // Obtiene la informaci�n de los objetos columna
   var columns = bootstrapTableInstance.options.columns;

   //As� como est� el c�digo no funciona, ocupa ir un nivel m�s adentro, pues el columns[0] es el que tiene el verdadero arreglo para iterar y obtener los t�tulos
   // Itera a trav�s de las columnas para obtener los t�tulos
   var columnLabels = [];
   columns.forEach(function (column) {
       if (column.title) {
           columnLabels.push(column.title);
       }
   });
   */
}
function ExportarDesdeServidor(idTabla, nombre) {
    //Obtiene los datos de la tabla enviada que son columnas visibles
    var informacionColumnasVisible = ObternerInformacionVisible(idTabla);  //Retorna una lista de objetos en formato json, para luego generar un objeto DataTable

    //Serializa el nuevo conjunto de datos a ser usado para generar el archivo de excel
    var datos = JSON.stringify(informacionColumnasVisible);

    //Obtiene las etiquetas de las columnas visibles para luego renombrar los nombre de
    //las columnas de DataTable que se usar� de base para generar el archivo de Excel
    var titulosColumna = ObtieneTitulosVisibles(idTabla); //Este c�digo funciona con un Bootstrap-Table, pero puede ser cambiado por uno equivalente, solo ocupa una lista de strings

    //Se crea un form oculto para hacerle submit e ir al servidor a obtener el archivo a descargar
    var form = document.createElement("form");
    form.setAttribute("method", "post");
    form.setAttribute("action", "ExportarExcel");

    //crea elementos tipo input para usarlos para enviar los par�metros
    var hiddenField = document.createElement("input");
    hiddenField.setAttribute("type", "hidden");
    hiddenField.setAttribute("name", "datos");
    hiddenField.setAttribute("value", datos); //datos contenidos en la tabla
    form.appendChild(hiddenField);

    hiddenField = document.createElement("input");
    hiddenField.setAttribute("type", "hidden");
    hiddenField.setAttribute("name", "encabezados");
    hiddenField.setAttribute("value", titulosColumna); //etiquetas de las columnas
    form.appendChild(hiddenField);

    hiddenField = document.createElement("input");
    hiddenField.setAttribute("type", "hidden");
    hiddenField.setAttribute("name", "nombre");
    hiddenField.setAttribute("value", nombre); //Texto usado para darle nombre a la hoja de excel donde se alcena la informaci�n enviada, as� como al archivo a exportar.
    form.appendChild(hiddenField);

    document.body.appendChild(form);

    //Hace la invacaci�n al m�todo en el servidor que retornar� el archivo de Excel
    form.submit();

    //Elimina el form oculto, luego del submit
    setTimeout(() => document.body.removeChild(form), 100); 
}
function ExportarTablaExcel(idTabla, tamanoPagina, nombre) {
    let cantidadMaximaRegistrosCliente = 9999;// 1000; --Se asigna cero porque los archivos generados con EPPlus fueron hasta 10 veces m�s peque�os que con xlsx.utils
    let tiempoEsperaMs = 300;

    // Cantidad de Registros
    var CantidadRegistros = $('#' + idTabla).bootstrapTable('getData').length;


    if (CantidadRegistros > cantidadMaximaRegistrosCliente) {
        ExportarDesdeServidor(idTabla, nombre)
    } else {
        // Muestra Columnas Ocultas
        var arrOcultos = $('#' + idTabla).bootstrapTable('getHiddenColumns');

        for (var i = 0; i < arrOcultos.length; i++) {
            $('#' + idTabla).bootstrapTable('showColumn', arrOcultos[i].field)
        }

        $.LoadingOverlay("show");

        //Hace visible todas las filas para poder exportar la totalidad de las filas.
        setTimeout(function () {

            // Muestra todos los datos - cambia los elementos por p�gina
            $('#' + idTabla).bootstrapTable('refreshOptions', {
                pagination: true,
                search: true,
                pageSize: CantidadRegistros
            });

        }, tiempoEsperaMs) //cantidad de milisegundos que se da para que el grid logre completar el despliegue del cambio

        //Genera el archivo de excel, y retorna la configuraci�n visual del grid antes de la acci�n de Exportar.
        setTimeout(function () {

            //$('#' + idInput).tableExport({
            //    type: 'excel',
            //    escape: false,
            //    exportDataType: 'all',
            //    refreshOptions: {
            //        exportDataType: 'all'
            //    }
            //});

            // este c�digo requiere la librer�a xlsx.core.min.js
            var contenidoArchivo = XLSX.utils.table_to_book(document.getElementById(idTabla));

            if (nombre == undefined || nombre == null) {
                nombre = "Reporte.xlsx";
            }
            else {
                nombre = nombre + ".xlsx";
            }
            /* Exporta el contenido de la tabla a Excel */
            XLSX.writeFile(contenidoArchivo, nombre);

            $('#' + idTabla).bootstrapTable('refreshOptions', {
                pagination: true,
                search: true,
                pageSize: tamanoPagina
            });

            // Oculta Columnas que originalmente no eran visibles
            for (var i = 0; i < arrOcultos.length; i++) {
                $('#' + idTabla).bootstrapTable('hideColumn', arrOcultos[i].field)
            }

            $.LoadingOverlay("hide");

        }, tiempoEsperaMs) //cantidad de milisegundos que se da para que el grid logre completar el despliegue del cambio
    }
}

function FechaFormatter(data) {
    return FormatearFecha(data, true); //'dd-mm-yyyy'
}

function NumToStringFormatter(value, row, index) {
    if (value != null && value != "") {
        return '\u200C' + value;
    }
    else {
        return "";
    }
};

//----------------------------------------------------------------------------
//Utilitarios para manejo de selectores
//----------------------------------------------------------------------------
/**
 * Remueve los elementos de un objecto select
 * @param {any} idSelector identificador en el DOM que corresponde a select a limpiar
 */
function LimpiarSelector(idSelector) {
    $("#" + idSelector + " option").each(function () {
        $(this).remove();
    });
}

function DeshabilitarChoices(instancia) {
    if (instancia) instancia.disable();
}

function HabilitarChoices(instancia) {
    if (instancia) instancia.enable();
}

function InicializarChoices(Instancia, Control, EsOrdernado) {//,PlaceHolder
    if (Instancia) {
        Instancia.destroy();
        Instancia = null;
    }
    // Strip server-rendered Choices markup to allow clean re-init
    var wrapper = Control.closest('.choices');
    if (wrapper) {
        Control.removeAttribute('hidden');
        Control.removeAttribute('tabindex');
        Control.removeAttribute('data-choice');
        Control.classList.remove('choices__input');
        Control.removeAttribute('disabled');
        wrapper.parentNode.replaceChild(Control, wrapper);
    }
    if (EsOrdernado == undefined || EsOrdernado == null) {
        EsOrdernado = true;
    }

    Instancia = new Choices(Control, {
        searchEnabled: true,
        removeItemButton: true,
        placeholder: true,
        shouldSort: EsOrdernado,
        placeholderValue: 'Seleccione un elemento',
        noChoicesText: 'No existen elementos',
        itemSelectText: 'Presione para seleccionar',
        noResultsText: 'No se encontraron elementos'
    });
    return Instancia
}

function LimpiarSeleccionChoices(Instancia, Control) {
    Instancia.removeActiveItems();
    //Control = '#' + Control;
    $(Control).val('');
    //$('#'+Control).val('');

}

//----------------------------------------------------------------------------
//Utilitarios para validaci�n de contendido usando expresiones regulares
//----------------------------------------------------------------------------
function TodasLetras(input) {
    var letras = /^[A-Za-z\s]+$/g;
    if (input.value.match(letras)) {
        return true;
    }
    else {
        return false;
    }
}
//----------------------------------------------------------------------------
function TodosNumeros(input) {
    var numeros = /^[0-9\s]+$/g;
    if (input.value.match(numeros)) {
        return true;
    }
    else {
        return false;
    }
}

//----------------------------------------------------------------------------
//Utilitarios para ventanas modales
//----------------------------------------------------------------------------
//se utiliza principalmente porque se estaba generando una excepci�n de javascript al cerrar las ventanas modales usando .modal('hide') relacionada con el focus.
// Error reportado en el navegador: Blocked aria-hidden on an element because its descendant retained focus
function LimpiarFocus() {
    if (document.activeElement instanceof HTMLElement)
        document.activeElement.blur();
}

function MostrarWarningError(titulo, mensaje) {
    $.LoadingOverlay("hide");

    $('#popFallo').modal('show');
    $('#popFallo .modal-title').html(titulo);
    $('#popFallo .popMensaje').html(mensaje);
    //$('#btnGuardar').prop('disabled', false);
    //$('#btnCancelar').prop('disabled', false);
}

function MostrarMensajeExito(titulo, mensaje) {
    $.LoadingOverlay("hide");

    $('#popExito').modal('show');
    $('#popExito .modal-title').html(titulo);
    $('#popExito .popMensaje').html(mensaje);
    //$('#btnGuardar').prop('disabled', false);
    //$('#btnCancelar').prop('disabled', false);
}

function MostrarMensajeConfirmacion(titulo, mensaje, textoBtnConfirmar, textoBtnNegar) {
    $.LoadingOverlay("hide");

    $('#popConfirmacion').modal('show');
    $('#popConfirmacion .modal-title').html(titulo);
    $('#popConfirmacion .popMensaje').html(mensaje);
    $('#btnConfirmar').prop('disabled', false);
    $('#btnNegar').prop('disabled', false);

    if (textoBtnConfirmar != null && textoBtnConfirmar != '') {
        $('#btnConfirmar').val(textoBtnConfirmar);
    }
    if (textoBtnNegar != null && textoBtnNegar != '') {
        $('#btnNegar').val(textoBtnNegar);
    }
}

//----------------------------------------------------------------------------
//Utilitarios para variables de session
//----------------------------------------------------------------------------
function AsignarTutoria(idTutoria, esRegresar) {
    let resultado = false;

    if (idTutoria > 0) {
        var parametros = "{idTutoria:" + idTutoria + ", esRegresar:" + esRegresar + " }";
        $.ajax({
            url: rootDirImage + 'RegistroTutoria/AsignarTutoria',
            dataType: 'json',
            type: 'POST',
            contentType: 'application/json',
            data: parametros,
            processData: false,
            async: false,
            success: function (data, textStatus, jQxhr) {
                if (data.CodigoRespuesta == 0) {
                    $.LoadingOverlay("hide");
                    resultado = true;
                }
                else {
                    $.LoadingOverlay("hide");
                    if (data.CodigoRespuesta == -2) {
                        MostrarWarningError('Error', data.MensajeRespuesta);
                    }
                    else {
                        MostrarWarningError('Error', 'Ocurri� un error al intentar asignar la tutor�a');
                    }
                }
            },
            error: function (jqXhr, textStatus, errorThrown) {
                $.LoadingOverlay("hide");

                MostrarWarningError('Error', '�Ocurri� un problema, int�ntelo de nuevo!');
            }
        })
    }
    else {
        MostrarWarningError('Error', '�Debe seleccionar la tutor�a a la que se le agregar� la asistencia!');
    }
    return resultado;
}

function DesasignarTutoria() {
    let resultado = false;
    $.ajax({
        url: rootDirImage + 'RegistroTutoria/DesasignarTutoria',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                $.LoadingOverlay("hide");
                resultado = true;
            }
            else {
                $.LoadingOverlay("hide");
                MostrarWarningError('Error', 'Ocurri� un error al intentar desasignar la tutor�a');
            }
        },
        error: function (jqXhr, textStatus, errorThrown) {
            $.LoadingOverlay("hide");

            MostrarWarningError('Error', '�Ocurri� un problema, int�ntelo de nuevo!');
        }
    });
}

function DesasignarRegistroTutoria() {
    let resultado = false;
    $.ajax({
        url: rootDirImage + 'RegistroTutoria/DesasignarRegistroTutoria',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {
                $.LoadingOverlay("hide");
                resultado = true;
            }
            else {
                $.LoadingOverlay("hide");
                MostrarWarningError('Error', 'Ocurri� un error al intentar desasignar el estudiante y la tutor�a');
            }
        },
        error: function (jqXhr, textStatus, errorThrown) {
            $.LoadingOverlay("hide");

            MostrarWarningError('Error', '�Ocurri� un problema, int�ntelo de nuevo!');
        }
    });
}

function ObtieneIdTutoriaRegresar() {
    let resultado = '';
    $.ajax({
        url: rootDirImage + 'RegistroTutoria/ObtenerIdTutoriaRegresar',
        dataType: 'json',
        type: 'POST',
        contentType: 'application/json',
        processData: false,
        async: false,
        success: function (data, textStatus, jQxhr) {
            if (data.CodigoRespuesta == 0) {

                $.LoadingOverlay("hide");
                resultado = data.ObjetoRespuesta;
            }
            else {
                $.LoadingOverlay("hide");
                MostrarWarningError('Error', 'Ocurri� un error al intentar desasignar la tutor�a');
            }
        },
        error: function (jqXhr, textStatus, errorThrown) {
            $.LoadingOverlay("hide");

            MostrarWarningError('Error', '�Ocurri� un problema, int�ntelo de nuevo!');
        }
    });
    return resultado;
}

//----------------------------------------------------------------------------
//Utilitarios para manejo de string
//----------------------------------------------------------------------------
function EsParametroConValor(parametro) {
    if (parametro != null && parametro != undefined && parametro != '') {
        return true;
    }
    else {
        return false;
    }

}

function RemplazarCaracteresEspeciales(original) {
    var nuevo = '';
    if (original != null) {
        nuevo = original.replace(/�/g, '&#193;;');
        nuevo = nuevo.replace(/�/g, '&#201;');
        nuevo = nuevo.replace(/�/g, '&#205;');
        nuevo = nuevo.replace(/�/g, '&#211;');
        nuevo = nuevo.replace(/�/g, '&#218;');
        nuevo = nuevo.replace(/�/g, '&#209;');
        nuevo = nuevo.replace(/�/g, '&#225;');
        nuevo = nuevo.replace(/�/g, '&#233;');
        nuevo = nuevo.replace(/�/g, '&#237;');
        nuevo = nuevo.replace(/�/g, '&#243;');
        nuevo = nuevo.replace(/�/g, '&#250;');
        nuevo = nuevo.replace(/�/g, '&#241;');
        nuevo = nuevo.replace(/�/g, '&#252;');
        nuevo = nuevo.replace(/`/g, '&#96;');
        nuevo = nuevo.replace(/�/g, '&#176;');
        nuevo = nuevo.replace(/�/g, '&#180;');
        nuevo = nuevo.replace(/�/g, '&#8216;');
        nuevo = nuevo.replace(/�/g, '&#8217;');
        nuevo = nuevo.replace(/�/g, '&#8220;');
        nuevo = nuevo.replace(/�/g, '&#8221;');
        nuevo = nuevo.replace(/�/g, '&#8211;');
    }
    return nuevo;
}

function BorrarTutoriaConfirmado() {
    if (typeof LimpiarFocus === 'function') LimpiarFocus();
    $('#popConfirmacion').modal('hide');
}
