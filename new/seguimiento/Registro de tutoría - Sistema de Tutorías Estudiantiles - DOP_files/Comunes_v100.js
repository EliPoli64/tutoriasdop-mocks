//----------------------------------------------------------------------------
//Utilitarios para manejo de fecha
//----------------------------------------------------------------------------
/**
 * toma una fecha en formato string ("/Date milisegundos") y la devuelve como un yyyy-mm-dd o dd-mm-yyyy dependiendo del valor del parámetro esDiaPrimero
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
 * Unifica la creación de los objetos bootstrapTable de la aplicación, puede enviarse las columnas que tendrá o no
 * @param {any} datos conjunto de datos que serán cargados en la tabla
 * @param {any} columnasTabla función que contiene las columnas que serán parte de la tabla, es opcional
 * @param {any} idTabla id del DOM que corresponde a la tabla a incializar 
 * @param {*} muestraExportar valor bool para indicar si debe mostrar o no el botón de exportar
 */
function CargaDatosTabla(datos, columnasTabla, idTabla, muestraExportar) {
    if (datos == null) {
        datos = [];
    }

    function aplicarAccesibilidadTabla() {
        var $table = $('#' + idTabla).closest('.bootstrap-table');
        var ths = $table.find('.fixed-table-header thead th');
        ths.attr('scope', 'col');
        var cols = columnasTabla();
        ths.each(function (i) {
            if (cols[i] && cols[i].title) {
                $(this).text(cols[i].title);
            }
            if (!$(this).attr('aria-sort')) {
                $(this).attr('aria-sort', 'none');
            }
        });
        var ftb = $('#' + idTabla).closest('.fixed-table-body');
        if (ftb.length) {
            ftb.attr({
                'tabindex': '0',
                'role': 'region',
                'aria-label': 'Contenido de la tabla. Use las flechas del teclado para desplazarse.'
            });
            ftb.off('keydown.tableScroll').on('keydown.tableScroll', function (e) {
                var $this = $(this);
                var step = 40;
                var pageStep = $this.height() * 0.8;
                switch (e.key) {
                    case 'ArrowDown': $this.scrollTop($this.scrollTop() + step); e.preventDefault(); break;
                    case 'ArrowUp': $this.scrollTop($this.scrollTop() - step); e.preventDefault(); break;
                    case 'PageDown': $this.scrollTop($this.scrollTop() + pageStep); e.preventDefault(); break;
                    case 'PageUp': $this.scrollTop($this.scrollTop() - pageStep); e.preventDefault(); break;
                    case 'Home': $this.scrollTop(0); e.preventDefault(); break;
                    case 'End': $this.scrollTop($this[0].scrollHeight); e.preventDefault(); break;
                }
            });
        }
        var searchInput = $table.find('.fixed-table-toolbar .search input');
        if (searchInput.length && !searchInput.attr('aria-label')) {
            searchInput.attr('aria-label', 'Buscar en la tabla');
        }
        ths.find('.th-inner a').each(function () {
            var $a = $(this);
            if ($a.parent().find('button.sort-btn').length) return;
            var text = $a.text().trim();
            var $btn = $('<button class="sort-btn" type="button" aria-label="Ordenar por ' + text + '">' + text + '</button>');
            $a.replaceWith($btn);
        });
        $table.find('.fixed-table-header table, .fixed-table-footer table').attr('role', 'presentation');
    }

    try {
        $('#' + idTabla).bootstrapTable('destroy').bootstrapTable({
            locale: 'es-CR',
            sortable: true,
            showExport: muestraExportar,
            mobileResponsive: true,
            toolbar: "#toolbar",
            showToggle: true,
            showColumns: true,
            exportDataType: 'all',
            exportTypes: ['excel', 'pdf', 'csv', 'xlsx', 'png'],
            exportOptions: {
                "onCellHtmlData": "DoOnCellHtmlData",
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
            search: true,
            visibleSearch: true,
            onPostHeader: function () {
                aplicarAccesibilidadTabla();
            },
            onPostBody: function () {
                aplicarAccesibilidadTabla();
            },
            onSort: function (name, order) {
                var ths = $('#' + idTabla + ' thead th');
                ths.removeAttr('aria-sort');
                var sortedCol = ths.filter(function () {
                    return $(this).text().trim() === name || $(this).data('field') === name;
                });
                if (sortedCol.length) {
                    sortedCol.attr('aria-sort', order === 'asc' ? 'ascending' : 'descending');
                } else {
                    ths.each(function () {
                        if (!$(this).attr('aria-sort')) {
                            $(this).attr('aria-sort', 'none');
                        }
                    });
                }
                var fieldName = sortedCol.length ? sortedCol.text().trim() : name;
                var sortOrderText = order === 'asc' ? 'ascendente' : 'descendente';
                var liveRegion = $('#aria-live-loading');
                liveRegion.text('Tabla ordenada por ' + fieldName + ', ' + sortOrderText + '.');
                setTimeout(function () { liveRegion.text(''); }, 3000);
                ths.find('button.sort-btn').attr('aria-label', function () {
                    var $th = $(this).closest('th');
                    var colName = $th.text().trim();
                    var sortState = $th.attr('aria-sort');
                    if (sortState === 'ascending' || sortState === 'descending') {
                        var dir = sortState === 'ascending' ? 'ascendente' : 'descendente';
                        return 'Ordenado por ' + colName + ', ' + dir;
                    }
                    return 'Ordenar por ' + colName;
                });
            },
            onPageChange: function (number, size) {
                var pagination = $('#' + idTabla).closest('.bootstrap-table').find('.pagination');
                pagination.find('li.active a, li.page-item.active a, .page-item.active .page-link').attr('aria-current', 'page');
                pagination.find('li:not(.active) a, .page-item:not(.active) .page-link').removeAttr('aria-current');
                pagination.find('.page-pre a, .page-item.previous a, a[aria-label="previous"]').attr('aria-label', 'Página anterior');
                pagination.find('.page-next a, .page-item.next a, a[aria-label="next"]').attr('aria-label', 'Página siguiente');
                var liveRegion = $('#aria-live-loading');
                liveRegion.text('Página ' + number + ' cargada.');
                setTimeout(function () { liveRegion.text(''); }, 3000);
            },
            onLoadSuccess: function (data) {
                var count = data ? data.length : 0;
                var liveRegion = $('#aria-live-loading');
                liveRegion.text(count + ' registros cargados en la tabla.');
                setTimeout(function () { liveRegion.text(''); }, 3000);
            },
            onSearch: function (text) {
                var visibleRows = $('#' + idTabla).bootstrapTable('getData').length;
                var liveRegion = $('#aria-live-loading');
                if (text) {
                    liveRegion.text('Búsqueda: ' + visibleRows + ' resultados.');
                } else {
                    liveRegion.text('Búsqueda limpiada. ' + visibleRows + ' registros visibles.');
                }
                setTimeout(function () { liveRegion.text(''); }, 3000);
            }
        })
    } catch (e) {
        console.error('Error al inicializar la tabla ' + idTabla + ':', e);
    }
}

/**
 * Unifica la creación de los objetos bootstrapTable de la aplicación, puede enviarse las columnas que tendrá o no
 * @param {any} datos conjunto de datos que serán cargados en la tabla
 * @param {any} idTabla id del DOM que corresponde a la tabla a incializar
 * @param {any} columnasTabla función que contiene las columnas que serán parte de la tabla, es opcional
 * @param {*} muestraExportar valor bool para indicar si debe mostrar o no el botón de exportar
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

    function aplicarAccesibilidadTabla() {
        var $table = $('#' + idTabla).closest('.bootstrap-table');
        var ths = $table.find('.fixed-table-header thead th');
        ths.attr('scope', 'col');
        var cols = columnasTabla();
        ths.each(function (i) {
            if (cols[i] && cols[i].title) {
                $(this).text(cols[i].title);
            }
            if (!$(this).attr('aria-sort')) {
                $(this).attr('aria-sort', 'none');
            }
        });
        var ftb = $('#' + idTabla).closest('.fixed-table-body');
        if (ftb.length) {
            ftb.attr({
                'tabindex': '0',
                'role': 'region',
                'aria-label': 'Contenido de la tabla. Use las flechas del teclado para desplazarse.'
            });
            ftb.off('keydown.tableScroll').on('keydown.tableScroll', function (e) {
                var $this = $(this);
                var step = 40;
                var pageStep = $this.height() * 0.8;
                switch (e.key) {
                    case 'ArrowDown': $this.scrollTop($this.scrollTop() + step); e.preventDefault(); break;
                    case 'ArrowUp': $this.scrollTop($this.scrollTop() - step); e.preventDefault(); break;
                    case 'PageDown': $this.scrollTop($this.scrollTop() + pageStep); e.preventDefault(); break;
                    case 'PageUp': $this.scrollTop($this.scrollTop() - pageStep); e.preventDefault(); break;
                    case 'Home': $this.scrollTop(0); e.preventDefault(); break;
                    case 'End': $this.scrollTop($this[0].scrollHeight); e.preventDefault(); break;
                }
            });
        }
        var searchInput = $table.find('.fixed-table-toolbar .search input');
        if (searchInput.length && !searchInput.attr('aria-label')) {
            searchInput.attr('aria-label', 'Buscar en la tabla');
        }
        ths.find('.th-inner a').each(function () {
            var $a = $(this);
            if ($a.parent().find('button.sort-btn').length) return;
            var text = $a.text().trim();
            var $btn = $('<button class="sort-btn" type="button" aria-label="Ordenar por ' + text + '">' + text + '</button>');
            $a.replaceWith($btn);
        });
        $table.find('.fixed-table-header table, .fixed-table-footer table').attr('role', 'presentation');
    }

    if (cantParametros == 3) { //Se especifica una función para definir las columnas de la tabla
        try {
            $('#' + idTabla).bootstrapTable();
            $('#' + idTabla).bootstrapTable('destroy').bootstrapTable({
                locale: 'es-CR',
                sortable: true,
                showExport: muestraExportar,
                mobileResponsive: true,
                toolbar: "#toolbar",
                showToggle: true,
                showColumns: true,
                showFooter: true,
                exportDataType: 'all',
                exportTypes: ['csv', 'txt', 'excel', 'pdf'],
                exportOptions: {
                    "onCellHtmlData": "DoOnCellHtmlData",
                    "fileName": idTabla
                },
                columns: columnasTabla(),
                classes: "table table-bordered table-striped table-responsive",
                theadClasses: "thead-dark",
                data: datos,
                toggle: "table",
                pagination: false,
                pageSize: "10",
                pageList: "[ALL]",
                search: true,
                visibleSearch: true,
                onPostHeader: function () {
                    aplicarAccesibilidadTabla();
                },
                onPostBody: function () {
                    aplicarAccesibilidadTabla();
                },
                onSort: function (name, order) {
                    var ths = $('#' + idTabla + ' thead th');
                    ths.removeAttr('aria-sort');
                    var sortedCol = ths.filter(function () {
                        return $(this).text().trim() === name || $(this).data('field') === name;
                    });
                    if (sortedCol.length) {
                        sortedCol.attr('aria-sort', order === 'asc' ? 'ascending' : 'descending');
                    } else {
                        ths.each(function () {
                            if (!$(this).attr('aria-sort')) {
                                $(this).attr('aria-sort', 'none');
                            }
                        });
                    }
                },
                onLoadSuccess: function (data) {
                    var count = data ? data.length : 0;
                    var liveRegion = $('#aria-live-loading');
                    liveRegion.text(count + ' registros cargados en la tabla.');
                    setTimeout(function () { liveRegion.text(''); }, 3000);
                },
                onSearch: function (text) {
                    var visibleRows = $('#' + idTabla).bootstrapTable('getData').length;
                    var liveRegion = $('#aria-live-loading');
                    if (text) {
                        liveRegion.text('Búsqueda: ' + visibleRows + ' resultados.');
                    } else {
                        liveRegion.text('Búsqueda limpiada. ' + visibleRows + ' registros visibles.');
                    }
                    setTimeout(function () { liveRegion.text(''); }, 3000);
                }
            });
        } catch (e) {
            console.error('Error al inicializar la tabla ' + idTabla + ':', e);
        }
    }

    if (cantParametros == 2 && typeof columnasTabla === "undefined") { //No se especifica una función para definir las columnas de la tabla
        try {
            $('#' + idTabla).bootstrapTable();
            $('#' + idTabla).bootstrapTable('destroy').bootstrapTable({
            locale: 'es-CR',
            sortable: true,
            showExport: true,
            mobileResponsive: true,
            toolbar: "#toolbar",
            showToggle: true,
            showColumns: true,
            showFooter: true,
            exportDataType: 'all',
            exportTypes: ['csv', 'txt', 'excel', 'pdf'],
            exportOptions: {
                "onCellHtmlData": "DoOnCellHtmlData",
                "fileName": idTabla
            },
            classes: "table table-bordered table-striped table-responsive",
            theadClasses: "thead-dark",
            data: datos,
            toggle: "table",
            pagination: false,
            pageSize: "10",
            pageList: "[ALL]",
            search: true,
            visibleSearch: true,
            onPostHeader: function () {
                var $table = $('#' + idTabla).closest('.bootstrap-table');
                $table.find('.fixed-table-header thead th').attr('scope', 'col');
                var ftb = $('#' + idTabla).closest('.fixed-table-body');
                if (ftb.length) {
                    ftb.attr({
                        'tabindex': '0',
                        'role': 'region',
                        'aria-label': 'Contenido de la tabla. Use las flechas del teclado para desplazarse.'
                    });
                    ftb.off('keydown.tableScroll').on('keydown.tableScroll', function (e) {
                        var $this = $(this);
                        var step = 40;
                        var pageStep = $this.height() * 0.8;
                        switch (e.key) {
                            case 'ArrowDown': $this.scrollTop($this.scrollTop() + step); e.preventDefault(); break;
                            case 'ArrowUp': $this.scrollTop($this.scrollTop() - step); e.preventDefault(); break;
                            case 'PageDown': $this.scrollTop($this.scrollTop() + pageStep); e.preventDefault(); break;
                            case 'PageUp': $this.scrollTop($this.scrollTop() - pageStep); e.preventDefault(); break;
                            case 'Home': $this.scrollTop(0); e.preventDefault(); break;
                            case 'End': $this.scrollTop($this[0].scrollHeight); e.preventDefault(); break;
                        }
                    });
                }
                var searchInput = $table.find('.fixed-table-toolbar .search input');
                if (searchInput.length && !searchInput.attr('aria-label')) {
                    searchInput.attr('aria-label', 'Buscar en la tabla');
                }
                $table.find('.fixed-table-header table, .fixed-table-footer table').attr('role', 'presentation');
            },
            onPostBody: function () {
                var ftb = $('#' + idTabla).closest('.fixed-table-body');
                if (ftb.length) {
                    ftb.attr({
                        'tabindex': '0',
                        'role': 'region',
                        'aria-label': 'Contenido de la tabla. Use las flechas del teclado para desplazarse.'
                    });
                }
                $('#' + idTabla).closest('.bootstrap-table').find('.fixed-table-header table, .fixed-table-footer table').attr('role', 'presentation');
            },
            onSort: function (name, order) {
                var ths = $('#' + idTabla + ' thead th');
                ths.removeAttr('aria-sort');
                var sortedCol = ths.filter(function () {
                    return $(this).text().trim() === name || $(this).data('field') === name;
                });
                if (sortedCol.length) {
                    sortedCol.attr('aria-sort', order === 'asc' ? 'ascending' : 'descending');
                } else {
                    ths.each(function () {
                        if (!$(this).attr('aria-sort')) {
                            $(this).attr('aria-sort', 'none');
                        }
                    });
                }
            },
            onLoadSuccess: function (data) {
                var count = data ? data.length : 0;
                var liveRegion = $('#aria-live-loading');
                liveRegion.text(count + ' registros cargados en la tabla.');
                setTimeout(function () { liveRegion.text(''); }, 3000);
            },
            onSearch: function (text) {
                var visibleRows = $('#' + idTabla).bootstrapTable('getData').length;
                var liveRegion = $('#aria-live-loading');
                if (text) {
                    liveRegion.text('Búsqueda: ' + visibleRows + ' resultados.');
                } else {
                    liveRegion.text('Búsqueda limpiada. ' + visibleRows + ' registros visibles.');
                }
                setTimeout(function () { liveRegion.text(''); }, 3000);
            }
        });
        } catch (e) {
            console.error('Error al inicializar la tabla ' + idTabla + ':', e);
        }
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
   //Esta solución para obtener el título de las columnas funciona solo si se ingresa un subnivel más
   var $table = $('#' + idTabla);

   // Obtiene la instancia del Bootstrap-Table
   var bootstrapTableInstance = $table.data('bootstrap.table');

   // Obtiene la información de los objetos columna
   var columns = bootstrapTableInstance.options.columns;

   //Así como está el código no funciona, ocupa ir un nivel más adentro, pues el columns[0] es el que tiene el verdadero arreglo para iterar y obtener los títulos
   // Itera a través de las columnas para obtener los títulos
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
    //las columnas de DataTable que se usará de base para generar el archivo de Excel
    var titulosColumna = ObtieneTitulosVisibles(idTabla); //Este código funciona con un Bootstrap-Table, pero puede ser cambiado por uno equivalente, solo ocupa una lista de strings

    //Se crea un form oculto para hacerle submit e ir al servidor a obtener el archivo a descargar
    var form = document.createElement("form");
    form.setAttribute("method", "post");
    form.setAttribute("action", "ExportarExcel");

    //crea elementos tipo input para usarlos para enviar los parámetros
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
    hiddenField.setAttribute("value", nombre); //Texto usado para darle nombre a la hoja de excel donde se alcena la información enviada, así como al archivo a exportar.
    form.appendChild(hiddenField);

    document.body.appendChild(form);

    //Hace la invacación al método en el servidor que retornará el archivo de Excel
    form.submit();

    //Elimina el form oculto, luego del submit
    setTimeout(() => document.body.removeChild(form), 100); 
}
function ExportarTablaExcel(idTabla, tamanoPagina, nombre) {
    let cantidadMaximaRegistrosCliente = 9999;// 1000; --Se asigna cero porque los archivos generados con EPPlus fueron hasta 10 veces más pequeños que con xlsx.utils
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

            // Muestra todos los datos - cambia los elementos por página
            $('#' + idTabla).bootstrapTable('refreshOptions', {
                pagination: true,
                search: true,
                pageSize: CantidadRegistros
            });

        }, tiempoEsperaMs) //cantidad de milisegundos que se da para que el grid logre completar el despliegue del cambio

        //Genera el archivo de excel, y retorna la configuración visual del grid antes de la acción de Exportar.
        setTimeout(function () {

            //$('#' + idInput).tableExport({
            //    type: 'excel',
            //    escape: false,
            //    exportDataType: 'all',
            //    refreshOptions: {
            //        exportDataType: 'all'
            //    }
            //});

            // este código requiere la librería xlsx.core.min.js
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
//Utilitarios para validación de contendido usando expresiones regulares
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
//se utiliza principalmente porque se estaba generando una excepción de javascript al cerrar las ventanas modales usando .modal('hide') relacionada con el focus.
// Error reportado en el navegador: Blocked aria-hidden on an element because its descendant retained focus
function LimpiarFocus() {
    if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
    }
}

function InicializarAccesibilidadMenu() {
    var menuItems = document.querySelectorAll('#navbarSupportedContent ul.nav li');
    var idCounter = 1;
    menuItems.forEach(function (item) {
        var oldId = item.id;
        if (oldId && oldId.startsWith('limenu-')) {
            item.id = 'limenu-' + idCounter;
            idCounter++;
        }
        var toggle = item.querySelector('[data-bs-toggle="dropdown"], .dropdown-toggle');
        if (toggle) {
            toggle.setAttribute('aria-haspopup', 'true');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.addEventListener('click', function () {
                var expanded = this.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
                this.setAttribute('aria-expanded', expanded);
            });
        }
    });
}

$(document).ready(function () {
    InicializarAccesibilidadMenu();
    $(document).on('LoadingOverlay:show', function () {
        var liveRegion = $('#aria-live-loading');
        if (liveRegion.length) {
            liveRegion.text('Cargando, espere por favor.');
        }
    });
    $(document).on('LoadingOverlay:hide', function () {
        var liveRegion = $('#aria-live-loading');
        if (liveRegion.length) {
            liveRegion.text('');
        }
    });
});

function EnfocarModal(modalId) {
    $(modalId).on('shown.bs.modal', function () {
        var firstFocusable = $(this).find('button, input, select, a[href], textarea, [tabindex]:not([tabindex="-1"])').first();
        if (firstFocusable.length) {
            firstFocusable.trigger('focus');
        }
    });
}

function EnfocarElemento(selector) {
    var el = $(selector);
    if (el.length) {
        el.attr('tabindex', '-1');
        el.trigger('focus');
    }
}

// Focus trap dentro de modales de Bootstrap
$(document).on('shown.bs.modal', '.modal', function () {
    var modal = $(this);
    var firstFocusable = modal.find('button, input, select, a[href], textarea, [tabindex]:not([tabindex="-1"])').first();
    var lastFocusable = modal.find('button, input, select, a[href], textarea, [tabindex]:not([tabindex="-1"])').last();

    function trapFocus(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable[0]) {
                    e.preventDefault();
                    lastFocusable.trigger('focus');
                }
            } else {
                if (document.activeElement === lastFocusable[0]) {
                    e.preventDefault();
                    firstFocusable.trigger('focus');
                }
            }
        }
        if (e.key === 'Escape') {
            modal.modal('hide');
        }
    }

    modal.off('keydown.trapfocus').on('keydown.trapfocus', trapFocus);

    if (firstFocusable.length) {
        firstFocusable.trigger('focus');
    }
});

// Al cerrar modal, devuelve foco al elemento que lo abrió
$(document).on('hidden.bs.modal', '.modal', function () {
    $(this).off('keydown.trapfocus');
    var trigger = $(this).data('previous-focus');
    if (trigger) {
        setTimeout(function () { $(trigger).trigger('focus'); }, 100);
    }
});

// Captura el elemento que activó la apertura de un modal para restaurar el foco al cerrarlo
$(document).on('show.bs.modal', '.modal', function () {
    var activeEl = document.activeElement;
    if (activeEl && activeEl !== document.body) {
        $(this).data('previous-focus', activeEl);
    }
});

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
                        MostrarWarningError('Error', 'Ocurrió un error al intentar asignar la tutoría');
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
        MostrarWarningError('Error', '¡Debe seleccionar la tutoría a la que se le agregará la asistencia!');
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
                MostrarWarningError('Error', 'Ocurrió un error al intentar desasignar la tutoría');
            }
        },
        error: function (jqXhr, textStatus, errorThrown) {
            $.LoadingOverlay("hide");

            MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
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
                MostrarWarningError('Error', 'Ocurrió un error al intentar desasignar el estudiante y la tutoría');
            }
        },
        error: function (jqXhr, textStatus, errorThrown) {
            $.LoadingOverlay("hide");

            MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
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
                MostrarWarningError('Error', 'Ocurrió un error al intentar desasignar la tutoría');
            }
        },
        error: function (jqXhr, textStatus, errorThrown) {
            $.LoadingOverlay("hide");

            MostrarWarningError('Error', '¡Ocurrió un problema, inténtelo de nuevo!');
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
        nuevo = original.replace(/Á/g, '&#193;;');
        nuevo = nuevo.replace(/É/g, '&#201;');
        nuevo = nuevo.replace(/Í/g, '&#205;');
        nuevo = nuevo.replace(/Ó/g, '&#211;');
        nuevo = nuevo.replace(/Ú/g, '&#218;');
        nuevo = nuevo.replace(/Ñ/g, '&#209;');
        nuevo = nuevo.replace(/á/g, '&#225;');
        nuevo = nuevo.replace(/é/g, '&#233;');
        nuevo = nuevo.replace(/í/g, '&#237;');
        nuevo = nuevo.replace(/ó/g, '&#243;');
        nuevo = nuevo.replace(/ú/g, '&#250;');
        nuevo = nuevo.replace(/ñ/g, '&#241;');
        nuevo = nuevo.replace(/ü/g, '&#252;');
        nuevo = nuevo.replace(/`/g, '&#96;');
        nuevo = nuevo.replace(/°/g, '&#176;');
        nuevo = nuevo.replace(/´/g, '&#180;');
        nuevo = nuevo.replace(/‘/g, '&#8216;');
        nuevo = nuevo.replace(/’/g, '&#8217;');
        nuevo = nuevo.replace(/“/g, '&#8220;');
        nuevo = nuevo.replace(/”/g, '&#8221;');
        nuevo = nuevo.replace(/–/g, '&#8211;');
    }
    return nuevo;
}

function BorrarTutoriaConfirmado() {
    if (typeof LimpiarFocus === 'function') LimpiarFocus();
    $('#popConfirmacion').modal('hide');
}
