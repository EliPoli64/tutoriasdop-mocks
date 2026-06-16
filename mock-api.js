(function() {
    'use strict';

    if (typeof $ === 'undefined' || !$.ajax) return;

    // ===== DATA POOLS (from Python generator script) =====
    var SEDES = [
        { Codigo: "CA", Nombre: "CAMPUS TECNOLOGICO CENTRAL CARTAGO" },
        { Codigo: "SC", Nombre: "CAMPUS TECNOLOGICO LOCAL SAN CARLOS" },
        { Codigo: "SJ", Nombre: "CAMPUS TECNOLOGICO LOCAL SAN JOSE" },
        { Codigo: "AL", Nombre: "CENTRO ACADEMICO DE ALAJUELA" },
        { Codigo: "LM", Nombre: "CENTRO ACADEMICO DE LIMON" },
        { Codigo: "GU", Nombre: "CENTRO ACADEMICO DE GUANACASTE" },
        { Codigo: "PU", Nombre: "CENTRO ACADEMICO DE PUNTARENAS" }
    ];

    var DEPARTAMENTOS = [
        { Codigo: "D01", Nombre: "MATEMATICA" },
        { Codigo: "D02", Nombre: "FISICA" },
        { Codigo: "D03", Nombre: "QUIMICA" },
        { Codigo: "D04", Nombre: "INGLES" },
        { Codigo: "D05", Nombre: "COMPUTACION" },
        { Codigo: "D06", Nombre: "BIOLOGIA" },
        { Codigo: "D07", Nombre: "ADMINISTRACION" },
        { Codigo: "D08", Nombre: "EDUCACION FISICA" },
        { Codigo: "D09", Nombre: "ESTUDIOS SOCIALES" },
        { Codigo: "D10", Nombre: "ESPAÑOL" }
    ];

    var PROFESORES = [
        "LUIS CHACON", "ROSA VARGAS", "JORGE CAMPOS", "MARIA JIMENEZ",
        "CARLOS SANDOVAL", "ANA RODRIGUEZ", "PEDRO MORA", "SOFIA QUESADA",
        "DIEGO FERNANDEZ", "ELENA CASTRO", "MARCO SOLIS", "LAURA BRENES",
        "ANDRES HERRERA", "PAOLA MARIN", "FERNANDO AGUILAR", "GABRIELA ROJAS",
        "RICARDO CORDERO", "VALERIA CHAVES", "OSCAR VEGA", "NATALIA RAMIREZ",
        "MANUEL CESPEDES", "ADRIANA VARGAS", "SERGIO PICADO", "KARLA CORRALES",
        "ESTEBAN ZAMORA", "MARIANA SALAS", "JOSE PEREZ", "RAQUEL VILLALOBOS",
        "ANDRES CASTRO", "ALEJANDRA BLANCO"
    ];

    var TIPOS_TUTORIA = [
        { Id: 1, Texto: "Tutoria grupal" },
        { Id: 2, Texto: "Tutoria individual" },
        { Id: 3, Texto: "Exito academico" }
    ];

    var ESTADOS_TUTORIA = [
        { Id: 1, Texto: "Validado" },
        { Id: 2, Texto: "Pendiente" },
        { Id: 3, Texto: "Invalido" }
    ];

    var MATERIAS = [
        // D01 MATEMATICA
        { Codigo: "CA1001", Nombre: "CALCULO I" },
        { Codigo: "CA2001", Nombre: "CALCULO II" },
        { Codigo: "CA3001", Nombre: "CALCULO III" },
        { Codigo: "MA1001", Nombre: "ALGEBRA LINEAL" },
        { Codigo: "ES1001", Nombre: "ECUACIONES DIFERENCIALES" },
        { Codigo: "MA2001", Nombre: "MATEMATICA DISCRETA" },
        // D02 FISICA
        { Codigo: "FI1001", Nombre: "FISICA GENERAL" },
        { Codigo: "FI2001", Nombre: "FISICA I" },
        { Codigo: "FI3001", Nombre: "FISICA II" },
        { Codigo: "FI4001", Nombre: "FISICA III" },
        { Codigo: "FI5001", Nombre: "FISICA MODERNA" },
        // D03 QUIMICA
        { Codigo: "QU1001", Nombre: "QUIMICA I" },
        { Codigo: "QU2001", Nombre: "QUIMICA II" },
        { Codigo: "QU3001", Nombre: "QUIMICA ORGANICA" },
        { Codigo: "QU4001", Nombre: "QUIMICA ANALITICA" },
        { Codigo: "QU5001", Nombre: "BIOQUIMICA" },
        // D04 INGLES
        { Codigo: "IN1001", Nombre: "INGLES I" },
        { Codigo: "IN2001", Nombre: "INGLES II" },
        { Codigo: "IN3001", Nombre: "INGLES III" },
        { Codigo: "IN4001", Nombre: "INGLES TECNICO" },
        { Codigo: "IN5001", Nombre: "INGLES DE NEGOCIOS" },
        // D05 COMPUTACION
        { Codigo: "IC1001", Nombre: "PROGRAMACION I" },
        { Codigo: "IC2001", Nombre: "PROGRAMACION II" },
        { Codigo: "IC3001", Nombre: "ESTRUCTURAS DE DATOS" },
        { Codigo: "IC4001", Nombre: "BASE DE DATOS I" },
        { Codigo: "IC5001", Nombre: "REDES" },
        { Codigo: "IC6001", Nombre: "SISTEMAS OPERATIVOS" },
        { Codigo: "IC7001", Nombre: "INGENIERIA DE SOFTWARE" },
        { Codigo: "IC8001", Nombre: "INTELIGENCIA ARTIFICIAL" },
        { Codigo: "IC9001", Nombre: "COMPILADORES" },
        { Codigo: "IC1101", Nombre: "ARQUITECTURA DE COMPUTADORAS" },
        // D06 BIOLOGIA
        { Codigo: "BI1001", Nombre: "BIOLOGIA GENERAL" },
        { Codigo: "BI2001", Nombre: "BIOLOGIA CELULAR" },
        { Codigo: "BI3001", Nombre: "GENETICA" },
        { Codigo: "BI4001", Nombre: "MICROBIOLOGIA" },
        { Codigo: "BI5001", Nombre: "ECOLOGIA" },
        // D07 ADMINISTRACION
        { Codigo: "AD1001", Nombre: "CONTABILIDAD" },
        { Codigo: "AD2001", Nombre: "ADMINISTRACION GENERAL" },
        { Codigo: "AD3001", Nombre: "RECURSOS HUMANOS" },
        { Codigo: "AD4001", Nombre: "MERCADEO" },
        { Codigo: "AD5001", Nombre: "FINANZAS" },
        { Codigo: "AD6001", Nombre: "GERENCIA DE PROYECTOS" },
        // D08 EDUCACION FISICA
        { Codigo: "EF1001", Nombre: "EDUCACION FISICA I" },
        { Codigo: "EF2001", Nombre: "EDUCACION FISICA II" },
        { Codigo: "EF3001", Nombre: "DEPORTE DE CONJUNTO" },
        { Codigo: "EF4001", Nombre: "NATACION" },
        { Codigo: "EF5001", Nombre: "AJEDREZ" },
        // D09 ESTUDIOS SOCIALES
        { Codigo: "SS1001", Nombre: "ESTUDIOS SOCIALES I" },
        { Codigo: "SS2001", Nombre: "ESTUDIOS SOCIALES II" },
        { Codigo: "SS3001", Nombre: "HISTORIA DE COSTA RICA" },
        { Codigo: "SS4001", Nombre: "GEOGRAFIA" },
        { Codigo: "SS5001", Nombre: "CIUDADANIA" },
        // D10 ESPAÑOL
        { Codigo: "ES1002", Nombre: "ESPAÑOL I" },
        { Codigo: "ES2002", Nombre: "ESPAÑOL II" },
        { Codigo: "ES3002", Nombre: "ESPAÑOL III" },
        { Codigo: "ES4002", Nombre: "LITERATURA" },
        { Codigo: "ES5002", Nombre: "REDACCIÓN" },
        { Codigo: "ES6002", Nombre: "LINGUISTICA" }
    ];

    var ESTUDIANTE_NOMBRES = [
        "SOFIA", "SANTIAGO", "VALENTINA", "SEBASTIAN", "ISABELLA",
        "MATEO", "LUCIANA", "BENJAMIN", "CAMILA", "EMILIANO",
        "MARIA", "JOSE", "ANA", "CARLOS", "LAURA",
        "ANDRES", "PAULA", "JORGE", "MARCELA", "FERNANDO",
        "ROLANDO", "ARMANDO", "MARIANELA", "ESTEBAN", "KATHERINE",
        "DANIEL", "ALEJANDRA", "PABLO", "MONICA", "RAUL"
    ];

    var ESTUDIANTE_APELLIDOS = [
        "SOLIS", "QUIROS", "CASTRO", "PALMA", "RAMIREZ",
        "CHACON", "VARGAS", "CAMPOS", "JIMENEZ", "SANDOVAL",
        "MORA", "QUESADA", "FERNANDEZ", "RODRIGUEZ", "MARIN",
        "HERRERA", "AGUILAR", "CORDERO", "CHAVES", "VEGA",
        "CESPEDES", "PICADO", "CORRALES", "ZAMORA", "SALAS",
        "BLANCO", "VILLALOBOS", "BRENES", "SOLANO", "ARIAS"
    ];

    var IND_SEXO = [
        { Id: 1, Texto: "MASCULINO" },
        { Id: 2, Texto: "FEMENINO" }
    ];

    // ===== HELPERS =====
    function pick(arr) {
        var idx = Math.floor(Math.random() * arr.length);
        return arr[idx];
    }

    function pickN(arr, n) {
        var shuffled = arr.slice();
        for (var i = shuffled.length - 1; i > 0 && i > n; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = shuffled[i];
            shuffled[i] = shuffled[j];
            shuffled[j] = temp;
        }
        return shuffled.slice(0, Math.min(n, shuffled.length));
    }

    function randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function randomCarnet(year) {
        return "" + year + String(randInt(100000, 999999));
    }

    function toDateString(d) {
        var dd = String(d.getDate()).padStart(2, '0');
        var mm = String(d.getMonth() + 1).padStart(2, '0');
        var yyyy = d.getFullYear();
        return yyyy + '-' + mm + '-' + dd;
    }

    function toDateStringDMY(d) {
        var dd = String(d.getDate()).padStart(2, '0');
        var mm = String(d.getMonth() + 1).padStart(2, '0');
        var yyyy = d.getFullYear();
        return dd + '-' + mm + '-' + yyyy;
    }

    function toEpochMs(d) {
        return d.getTime();
    }

    function dateStrToEpoch(value) {
        var p = value.split('-');
        if (p.length === 3) {
            if (p[0].length === 4) return new Date(p[0], p[1] - 1, p[2]);
            return new Date(p[2], p[1] - 1, p[0]);
        }
        return new Date();
    }

    // ===== GENERATE ENTITIES =====
    var mockState = {
        periodos: [],
        sedes: [],
        departamentos: [],
        profesores: [],
        materias: [],
        materiasPeriodo: [],
        semanas: [],
        estudiantes: [],
        tutorias: [],
        estudiantesTutoria: [],
        matriculas: [],
        sessionTutoriaId: null,
        sessionRegistroTutoria: null,
        _nextTutoriaId: 1,
        _nextEstTutoriaId: 1,
        _initialized: false
    };

    function initializeMockData() {
        if (mockState._initialized) return;
        mockState._initialized = true;

        // Seed for deterministic-ish generation
        var seed = 42;
        function seededRandom() {
            seed = (seed * 9301 + 49297) % 233280;
            return seed / 233280;
        }
        // Override Math.random temporarily
        var origRandom = Math.random;
        Math.random = seededRandom;

        // SEDES
        for (var i = 0; i < SEDES.length; i++) {
            mockState.sedes.push({ ID_Sede: i + 1, Codigo: SEDES[i].Codigo, Nombre: SEDES[i].Codigo + " - " + SEDES[i].Nombre, Descripcion: SEDES[i].Codigo + " - " + SEDES[i].Nombre });
        }

        // DEPARTAMENTOS
        for (var i = 0; i < DEPARTAMENTOS.length; i++) {
            mockState.departamentos.push({
                ID_Departamento: i + 1,
                Codigo: DEPARTAMENTOS[i].Codigo,
                Nombre: DEPARTAMENTOS[i].Nombre
            });
        }

        // PROFESORES
        for (var i = 0; i < PROFESORES.length; i++) {
            mockState.profesores.push({ ID_Profesor: i + 1, Nombre: PROFESORES[i] });
        }

        // MATERIAS — assigned to departments by grouped blocks
        var deptAssign = [
            { deptIdx: 0, count: 6 },  // D01 MATEMATICA
            { deptIdx: 1, count: 5 },  // D02 FISICA
            { deptIdx: 2, count: 5 },  // D03 QUIMICA
            { deptIdx: 3, count: 5 },  // D04 INGLES
            { deptIdx: 4, count: 10 }, // D05 COMPUTACION
            { deptIdx: 5, count: 5 },  // D06 BIOLOGIA
            { deptIdx: 6, count: 6 },  // D07 ADMINISTRACION
            { deptIdx: 7, count: 5 },  // D08 EDUCACION FISICA
            { deptIdx: 8, count: 5 },  // D09 ESTUDIOS SOCIALES
            { deptIdx: 9, count: 6 }   // D10 ESPAÑOL
        ];
        var mIdx = 0;
        for (var da = 0; da < deptAssign.length; da++) {
            var deptInfo = mockState.departamentos[deptAssign[da].deptIdx];
            for (var c = 0; c < deptAssign[da].count; c++) {
                mockState.materias.push({
                    ID_Materia: mIdx + 1,
                    Codigo: MATERIAS[mIdx].Codigo,
                    Nombre: MATERIAS[mIdx].Nombre,
                    ID_Departamento: deptInfo.ID_Departamento,
                    Depto: deptInfo.Codigo
                });
                mIdx++;
            }
        }

        // PERIODOS
        var periodosData = [
            { Id: 1, Modalidad: 1, Anno: 2024, Desc: "1 S 2024" },
            { Id: 2, Modalidad: 2, Anno: 2024, Desc: "2 S 2024" },
            { Id: 3, Modalidad: 1, Anno: 2025, Desc: "1 S 2025" },
            { Id: 4, Modalidad: 2, Anno: 2025, Desc: "2 S 2025" },
            { Id: 5, Modalidad: 1, Anno: 2026, Desc: "1 S 2026" }
        ];
        for (var i = 0; i < periodosData.length; i++) {
            mockState.periodos.push({
                ID_Periodo: periodosData[i].Id,
                Descripcion: periodosData[i].Desc,
                IdeModalidad: periodosData[i].Modalidad,
                NumAnno: periodosData[i].Anno
            });
        }

        // SEMANAS
        for (var p = 0; p < mockState.periodos.length; p++) {
            var pid = mockState.periodos[p].ID_Periodo;
            var modalidad = mockState.periodos[p].IdeModalidad;
            var anno = mockState.periodos[p].NumAnno;
            var baseMonth = modalidad === 1 ? 1 : 7;
            var baseDay = modalidad === 1 ? 23 : 4;
            var start = new Date(anno, baseMonth, baseDay);
            for (var wn = 1; wn <= 16; wn++) {
                var ws = new Date(start);
                ws.setDate(ws.getDate() + (wn - 1) * 7);
                var we = new Date(ws);
                we.setDate(we.getDate() + 6);
                mockState.semanas.push({
                    ID_Semana: mockState.semanas.length + 1,
                    NumeroSemana: wn,
                    FechaInicio: toDateString(ws),
                    FechaFinal: toDateString(we),
                    ID_Periodo: pid
                });
            }
        }

        // ESTUDIANTES
        var estudiantesSet = {};
        for (var i = 0; i < 60; i++) {
            var nombre = ESTUDIANTE_NOMBRES[i % ESTUDIANTE_NOMBRES.length];
            var ap1 = ESTUDIANTE_APELLIDOS[i % ESTUDIANTE_APELLIDOS.length];
            var ap2 = ESTUDIANTE_APELLIDOS[(i + 7) % ESTUDIANTE_APELLIDOS.length];
            var fullName = nombre + " " + ap1 + " " + ap2;
            var carnet = randomCarnet(randInt(2020, 2026));
            while (estudiantesSet[carnet]) {
                carnet = randomCarnet(randInt(2020, 2026));
            }
            estudiantesSet[carnet] = true;
            var sede = mockState.sedes[i % mockState.sedes.length];
            var depto = mockState.departamentos[i % mockState.departamentos.length];
            mockState.estudiantes.push({
                ID_Estudiante: i + 1,
                Carnet: carnet,
                Nombre: fullName,
                ID_Sede: sede.ID_Sede,
                ID_Departamento: depto.ID_Departamento,
                Sede: sede.Codigo,
                Depto: depto.Codigo,
                Telefono: randInt(2000, 9999) + "-" + randInt(1000, 9999),
                Email: nombre.toLowerCase() + "." + ap1.toLowerCase() + "." + carnet.substr(0, 4) + "@estudiantec.cr",
                IndSexo: i % 2 + 1,
                EsTutor: i < 10 ? 1 : 0
            });
        }

        // MATERIA PERIODO (cross product of materias x periodos)
        var mpId = 0;
        for (var p = 0; p < mockState.periodos.length; p++) {
            for (var m = 0; m < mockState.materias.length; m++) {
                mpId++;
                var sede = mockState.sedes[m % mockState.sedes.length];
                mockState.materiasPeriodo.push({
                    ID_MateriaPeriodo: mpId,
                    ID_Materia: mockState.materias[m].ID_Materia,
                    ID_Periodo: mockState.periodos[p].ID_Periodo,
                    ID_Sede: sede.ID_Sede
                });
            }
        }

        // TUTORIAS
        var nextId = 1;
        for (var t = 0; t < 50; t++) {
            var mp = mockState.materiasPeriodo[Math.floor(t * mockState.materiasPeriodo.length / 50)];
            var materia = null;
            for (var mi = 0; mi < mockState.materias.length; mi++) {
                if (mockState.materias[mi].ID_Materia === mp.ID_Materia) {
                    materia = mockState.materias[mi];
                    break;
                }
            }
            var periodo = null;
            for (var pi = 0; pi < mockState.periodos.length; pi++) {
                if (mockState.periodos[pi].ID_Periodo === mp.ID_Periodo) {
                    periodo = mockState.periodos[pi];
                    break;
                }
            }
            var sedeT = null;
            for (var si = 0; si < mockState.sedes.length; si++) {
                if (mockState.sedes[si].ID_Sede === mp.ID_Sede) {
                    sedeT = mockState.sedes[si];
                    break;
                }
            }
            var semanasPeriodo = [];
            for (var swi = 0; swi < mockState.semanas.length; swi++) {
                if (mockState.semanas[swi].ID_Periodo === mp.ID_Periodo) {
                    semanasPeriodo.push(mockState.semanas[swi]);
                }
            }
            var sem = semanasPeriodo.length > 0 ? semanasPeriodo[t % semanasPeriodo.length] : null;
            var tutor = mockState.profesores[t % mockState.profesores.length];
            var tipoT = TIPOS_TUTORIA[t % TIPOS_TUTORIA.length];
            // Use the week's start date as the tutoría date
            var fecha = new Date();
            if (sem) {
                var p = sem.FechaInicio.split('-');
                fecha = new Date(p[0], p[1] - 1, p[2]);
            }
            fecha.setDate(fecha.getDate() + Math.floor(t / 3) % 3); // spread across the week

            // Get the department for this materia
            var deptoT = null;
            for (var di = 0; di < mockState.departamentos.length; di++) {
                if (materia && mockState.departamentos[di].Codigo === materia.Depto) {
                    deptoT = mockState.departamentos[di];
                    break;
                }
            }

            mockState.tutorias.push({
                ID_Tutoria: nextId,
                ID_TipoTutoria: tipoT.Id,
                TipoTutoria: tipoT.Texto,
                ID_Semana: sem ? sem.ID_Semana : 1,
                NumeroSemana: sem ? sem.NumeroSemana : 1,
                ID_Periodo: mp.ID_Periodo,
                Periodo: periodo ? periodo.Descripcion : "",
                ID_Materia: mp.ID_Materia,
                CodMateria: materia ? materia.Codigo : "",
                Materia: materia ? materia.Codigo + " - " + materia.Nombre : "",
                ID_Tutor: tutor.ID_Profesor,
                Tutor: tutor.Nombre,
                ID_Sede: mp.ID_Sede,
                CodSede: sedeT ? sedeT.Codigo : "",
                FechaTutoria: toDateStringDMY(fecha),
                FechaTutoriaEpoch: "/Date(" + toEpochMs(fecha) + ")/",
                ID_Departamento: deptoT ? deptoT.ID_Departamento : 1,
                Departamento: deptoT ? deptoT.Codigo : "",
                ID_MateriaPeriodo: mp.ID_MateriaPeriodo
            });
            nextId++;
        }
        mockState._nextTutoriaId = nextId;

        // ESTUDIANTES TUTORIA (asistencia - 3-8 per tutoring session)
        var etId = 1;
        for (var t = 0; t < mockState.tutorias.length; t++) {
            var tut = mockState.tutorias[t];
            var numStudents = randInt(3, 8);
            var pool = pickN(mockState.estudiantes, numStudents);
            for (var s = 0; s < pool.length; s++) {
                var est = pool[s];
                var estado = Math.random() < 0.7 ? 1 : (Math.random() < 0.8 ? 2 : 3);
                var estadoText = estado === 1 ? "Validado" : (estado === 2 ? "Pendiente" : "Invalido");
                var deptoE = null;
                for (var di = 0; di < mockState.departamentos.length; di++) {
                    if (mockState.departamentos[di].Codigo === est.Depto) {
                        deptoE = mockState.departamentos[di];
                        break;
                    }
                }
                mockState.estudiantesTutoria.push({
                    ID_EstudianteTutoria: etId,
                    ID_Tutoria: tut.ID_Tutoria,
                    ID_Estudiante: est.ID_Estudiante,
                    Carnet: est.Carnet,
                    Nombre: est.Nombre,
                    ID_Departamento: est.ID_Departamento,
                    CodDepartamento: deptoE ? deptoE.Codigo : "",
                    Departamento: deptoE ? deptoE.Nombre : "",
                    ID_Materia: tut.ID_Materia,
                    CodMateria: tut.CodMateria,
                    MateriaDsc: tut.Materia,
                    ID_Sede: tut.ID_Sede,
                    CodSede: tut.CodSede,
                    ID_EstadoTutoria: estado,
                    Estado: estadoText,
                    FechaTutoria: tut.FechaTutoriaEpoch,
                    TipoTutoria: tut.TipoTutoria,
                    Tutor: tut.Tutor,
                    ID_TipoTutoria: tut.ID_TipoTutoria,
                    ID_Tutor: tut.ID_Tutor
                });
                etId++;
            }
        }
        mockState._nextEstTutoriaId = etId;

        // MATRICULAS (for enrollment report)
        for (var i = 0; i < 80; i++) {
            var estM = mockState.estudiantes[i % mockState.estudiantes.length];
            var matM = mockState.materias[i % mockState.materias.length];
            var perM = mockState.periodos[i % mockState.periodos.length];
            var sedM = mockState.sedes[i % mockState.sedes.length];
            var profM = mockState.profesores[i % mockState.profesores.length];
            var deptoM = null;
            for (var di = 0; di < mockState.departamentos.length; di++) {
                if (mockState.departamentos[di].Codigo === matM.Depto) {
                    deptoM = mockState.departamentos[di];
                    break;
                }
            }
            mockState.matriculas.push({
                Carnet: estM.Carnet,
                Estudiante: estM.Nombre,
                Codigo: matM.Codigo,
                Materia: matM.Nombre,
                Estado: "Matriculado",
                Rn: randInt(1, 999),
                NumeroGrupo: randInt(1, 5),
                Sede: sedM.Codigo + " - " + sedM.Nombre,
                Profesor: profM.Nombre,
                Periodo: perM.Descripcion,
                IdMateriaRegistrada: matM.Codigo,
                MateriaRegistrada: matM.Nombre,
                IdDeptoRegistrado: deptoM ? deptoM.Codigo : "",
                DepartamentoRegistrado: deptoM ? deptoM.Nombre : "",
                IdSedeRegistrada: sedM.Codigo,
                Telefono: estM.Telefono,
                Email: estM.Email,
                NumeroGrupo: randInt(1, 5),
                Consultas: randInt(1, 12)
            });
        }

        Math.random = origRandom;
    }

    // Pre-initialize
    initializeMockData();

    // ===== RESPONSE BUILDER =====
    function successResponse(data) {
        return { CodigoRespuesta: 0, ObjetoRespuesta: data, MensajeRespuesta: null };
    }

    function errorResponse(msg, code) {
        return { CodigoRespuesta: code || -1, ObjetoRespuesta: null, MensajeRespuesta: msg || "Error" };
    }

    function okResponse() {
        return { CodigoRespuesta: 0, ObjetoRespuesta: null, MensajeRespuesta: null };
    }

    function parseParams(paramStr) {
        if (!paramStr || paramStr === '{}') return {};
        try {
            return JSON.parse(paramStr);
        } catch (e) {
            // Handle non-standard JSON like "{id:1, name:'test'}"
            var obj = {};
            var cleaned = paramStr.replace(/^\{|\}$/g, '').trim();
            if (!cleaned) return obj;
            var pairs = cleaned.split(',');
            for (var i = 0; i < pairs.length; i++) {
                var pair = pairs[i].split(':');
                if (pair.length === 2) {
                    var key = pair[0].trim().replace(/"/g, '');
                    var val = pair[1].trim().replace(/^"(.*)"$/, '$1');
                    if (val === 'null') val = null;
                    if (val !== null && !isNaN(val) && val !== '') val = Number(val);
                    obj[key] = val;
                }
            }
            return obj;
        }
    }

    // Extract JSON from the nested { "filtros": {...} } pattern
    function parseFilterParams(paramStr) {
        if (!paramStr) return {};
        try {
            var parsed = JSON.parse(paramStr);
            if (parsed.filtros) return parsed.filtros;
            return parsed;
        } catch (e) {
            return parseParams(paramStr);
        }
    }

    // ===== ROUTER =====
    function handleRequest(url, method, dataStr) {
        var params = {};
        if (method === 'POST' && dataStr) {
            params = parseFilterParams(dataStr);
            var simpleParams = parseParams(dataStr);
            for (var k in simpleParams) {
                if (simpleParams.hasOwnProperty(k) && !params.hasOwnProperty(k)) {
                    params[k] = simpleParams[k];
                }
            }
        }

        // ---- RegistroTutoria endpoints ----
        if (url.indexOf('RegistroTutoria/ObtenerPeriodos') >= 0) {
            return successResponse(mockState.periodos);
        }

        if (url.indexOf('RegistroTutoria/ObtenerCampusCentros') >= 0) {
            return successResponse(mockState.sedes);
        }

        if (url.indexOf('RegistroTutoria/ObtenerTipoTutoria') >= 0) {
            return successResponse(TIPOS_TUTORIA.map(function(t) {
                return { Identificador: t.Id, Texto: t.Texto };
            }));
        }

        if (url.indexOf('RegistroTutoria/ObtenerListadoEstadosTutoria') >= 0) {
            return successResponse(ESTADOS_TUTORIA.map(function(e) {
                return { Identificador: e.Id, Texto: e.Texto };
            }));
        }

        if (url.indexOf('RegistroTutoria/ObtenerDepartamentosSede') >= 0) {
            return successResponse(mockState.departamentos.map(function(d) {
                return { Identificador: d.Codigo, Texto: d.Codigo + " - " + d.Nombre };
            }));
        }

        if (url.indexOf('RegistroTutoria/ObtenerMateriaPeriodo') >= 0) {
            var filteredMP = [];
            var idPer = params.idPeriodo;
            var idSede = params.idSede;
            var idDepto = params.idDepartamento;
            for (var i = 0; i < mockState.materiasPeriodo.length; i++) {
                var mp = mockState.materiasPeriodo[i];
                if (idPer && idPer !== mp.ID_Periodo && idPer !== null) continue;
                if (idSede && idSede !== mp.ID_Sede && idSede !== null) continue;
                var materia = null;
                for (var mi = 0; mi < mockState.materias.length; mi++) {
                    if (mockState.materias[mi].ID_Materia === mp.ID_Materia) {
                        materia = mockState.materias[mi];
                        break;
                    }
                }
                if (idDepto && idDepto !== null && materia && materia.Depto !== idDepto) continue;
                filteredMP.push(mp);
            }
            var unique = {};
            var result = [];
            for (var i = 0; i < filteredMP.length; i++) {
                var mp2 = filteredMP[i];
                var mat = null;
                for (var mi = 0; mi < mockState.materias.length; mi++) {
                    if (mockState.materias[mi].ID_Materia === mp2.ID_Materia) {
                        mat = mockState.materias[mi];
                        break;
                    }
                }
                if (mat && !unique[mat.Codigo]) {
                    unique[mat.Codigo] = true;
                    result.push({ Identificador: mp2.ID_MateriaPeriodo, Texto: mat.Codigo + " - " + mat.Nombre });
                }
            }
            return successResponse(result);
        }

        if (url.indexOf('RegistroTutoria/ObtenerTutores') >= 0) {
            var filteredProf = [];
            var idMateriaPeriodo = params.idMateriaPeriodo;
            for (var i = 0; i < mockState.profesores.length; i++) {
                filteredProf.push(mockState.profesores[i]);
            }
            return successResponse(filteredProf.map(function(p) {
                return { Identificador: p.ID_Profesor, Texto: p.Nombre };
            }));
        }

        if (url.indexOf('RegistroTutoria/ObtenerSemanas') >= 0) {
            var idPerSem = params.idPeriodo || params.id;
            var filteredSem = [];
            for (var i = 0; i < mockState.semanas.length; i++) {
                if (idPerSem && mockState.semanas[i].ID_Periodo !== idPerSem) continue;
                filteredSem.push(mockState.semanas[i]);
            }
            return successResponse(filteredSem.map(function(s) {
                return {
                    Identificador: s.ID_Semana,
                    Texto: "Semana " + s.NumeroSemana + " (" + s.FechaInicio + " al " + s.FechaFinal + ")"
                };
            }));
        }

        if (url.indexOf('RegistroTutoria/ObtenerSemanaPorFecha') >= 0) {
            var fechaParam = params.fechaTutoria;
            if (typeof fechaParam === 'string') {
                var d = dateStrToEpoch(fechaParam);
                for (var i = 0; i < mockState.semanas.length; i++) {
                    var wsParts = mockState.semanas[i].FechaInicio.split('-');
                    var weParts = mockState.semanas[i].FechaFinal.split('-');
                    var ws2 = new Date(wsParts[0], wsParts[1] - 1, wsParts[2]);
                    var we2 = new Date(weParts[0], weParts[1] - 1, weParts[2]);
                    if (d >= ws2 && d <= we2) {
                        return successResponse([{ ID_Semana: mockState.semanas[i].ID_Semana }]);
                    }
                }
                return successResponse([]);
            }
            return successResponse([]);
        }

        if (url.indexOf('RegistroTutoria/ObtenerTutorias') >= 0) {
            var filteredTut = [];
            for (var i = 0; i < mockState.tutorias.length; i++) {
                var tut = mockState.tutorias[i];
                var match = true;
                if (params.idPeriodo && params.idPeriodo !== null && tut.ID_Periodo !== params.idPeriodo) match = false;
                if (params.idMateriaPeriodo && params.idMateriaPeriodo !== null) {
                    if (tut.ID_MateriaPeriodo !== params.idMateriaPeriodo) match = false;
                }
                if (params.idTutor && params.idTutor !== null && tut.ID_Tutor !== params.idTutor) match = false;
                if (params.idSemana && params.idSemana !== null && tut.ID_Semana !== params.idSemana) match = false;
                if (params.idTipoTutoria && params.idTipoTutoria !== null && tut.ID_TipoTutoria !== params.idTipoTutoria) match = false;
                if (params.fechaTutoria && params.fechaTutoria !== null) {
                    var ft = params.fechaTutoria;
                    if (typeof ft === 'string') {
                        // Normalize: input can be yyyy-mm-dd or dd-mm-yyyy
                        var parts = ft.split('-');
                        if (parts.length === 3) {
                            var dIn, mIn, yIn;
                            if (parts[0].length === 4) { yIn = parts[0]; mIn = parts[1]; dIn = parts[2]; }
                            else { dIn = parts[0]; mIn = parts[1]; yIn = parts[2]; }
                            // Compare with dd-mm-yyyy format stored
                            var tutParts = tut.FechaTutoria.split('-');
                            if (tutParts.length === 3) {
                                if (tutParts[2] !== yIn || tutParts[1] !== mIn || tutParts[0] !== dIn) match = false;
                            } else { match = false; }
                        } else { match = false; }
                    }
                }
                if (match) filteredTut.push(tut);
            }
            return successResponse(filteredTut.map(function(t) {
                return { Identificador: t.ID_Tutoria, Texto: "Tutoria #" + t.ID_Tutoria + " - " + t.FechaTutoria };
            }));
        }

        if (url.indexOf('RegistroTutoria/ObtenerTutoria') >= 0) {
            var idT = params.idTutoria || params.id;
            if (idT === null || idT === undefined || idT === -1) {
                // Return first one as default
                if (mockState.tutorias.length > 0) {
                    var first = mockState.tutorias[0];
                    var per = null;
                    for (var pi = 0; pi < mockState.periodos.length; pi++) {
                        if (mockState.periodos[pi].ID_Periodo === first.ID_Periodo) { per = mockState.periodos[pi]; break; }
                    }
                    var mat = null;
                    for (var mi = 0; mi < mockState.materias.length; mi++) {
                        if (mockState.materias[mi].ID_Materia === first.ID_Materia) { mat = mockState.materias[mi]; break; }
                    }
                    var dep = null;
                    for (var di = 0; di < mockState.departamentos.length; di++) {
                        if (mockState.departamentos[di].ID_Departamento === first.ID_Departamento) { dep = mockState.departamentos[di]; break; }
                    }
                    return successResponse([{
                        ID_Tutoria: first.ID_Tutoria,
                        ID_Semana: first.ID_Semana,
                        ID_Periodo: first.ID_Periodo,
                        Periodo: per ? per.Descripcion : "",
                        ID_Materia: first.ID_Materia,
                        ID_MateriaPeriodo: first.ID_MateriaPeriodo,
                        ID_Tutor: first.ID_Tutor,
                        Tutor: first.Tutor,
                        ID_Sede: first.ID_Sede,
                        CodSede: first.CodSede,
                        ID_Departamento: first.ID_Departamento,
                        Departamento: dep ? dep.Codigo : "",
                        ID_TipoTutoria: first.ID_TipoTutoria,
                        TipoTutoria: first.TipoTutoria,
                        FechaTutoria: first.FechaTutoriaEpoch,
                        NumeroSemana: first.NumeroSemana,
                        Materia: mat ? mat.Codigo + " - " + mat.Nombre : ""
                    }]);
                }
                return successResponse([]);
            }
            for (var i = 0; i < mockState.tutorias.length; i++) {
                if (mockState.tutorias[i].ID_Tutoria === idT || mockState.tutorias[i].ID_Tutoria === Number(idT)) {
                    var tut2 = mockState.tutorias[i];
                    var per2 = null;
                    for (var pi = 0; pi < mockState.periodos.length; pi++) {
                        if (mockState.periodos[pi].ID_Periodo === tut2.ID_Periodo) { per2 = mockState.periodos[pi]; break; }
                    }
                    var mat2 = null;
                    for (var mi = 0; mi < mockState.materias.length; mi++) {
                        if (mockState.materias[mi].ID_Materia === tut2.ID_Materia) { mat2 = mockState.materias[mi]; break; }
                    }
                    var dep2 = null;
                    for (var di = 0; di < mockState.departamentos.length; di++) {
                        if (mockState.departamentos[di].ID_Departamento === tut2.ID_Departamento) { dep2 = mockState.departamentos[di]; break; }
                    }
                    return successResponse([{
                        ID_Tutoria: tut2.ID_Tutoria,
                        ID_Semana: tut2.ID_Semana,
                        NumeroSemana: tut2.NumeroSemana,
                        ID_Periodo: tut2.ID_Periodo,
                        Periodo: per2 ? per2.Descripcion : "",
                        ID_Materia: tut2.ID_Materia,
                        ID_MateriaPeriodo: tut2.ID_MateriaPeriodo,
                        ID_Tutor: tut2.ID_Tutor,
                        Tutor: tut2.Tutor,
                        ID_Sede: tut2.ID_Sede,
                        CodSede: tut2.CodSede,
                        ID_Departamento: tut2.ID_Departamento,
                        Departamento: dep2 ? dep2.Codigo : "",
                        ID_TipoTutoria: tut2.ID_TipoTutoria,
                        TipoTutoria: tut2.TipoTutoria,
                        FechaTutoria: tut2.FechaTutoriaEpoch,
                        Materia: mat2 ? mat2.Codigo + " - " + mat2.Nombre : ""
                    }]);
                }
            }
            return successResponse([]);
        }

        if (url.indexOf('RegistroTutoria/ObtenerAsistenciaPorTutoria') >= 0) {
            var idTutAsis = params.idTutoria || params.id;
            var result = [];
            for (var i = 0; i < mockState.estudiantesTutoria.length; i++) {
                if (mockState.estudiantesTutoria[i].ID_Tutoria === Number(idTutAsis)) {
                    result.push(mockState.estudiantesTutoria[i]);
                }
            }
            return successResponse(result);
        }

        if (url.indexOf('RegistroTutoria/ObtenerEstudianteMatriculados') >= 0) {
            return successResponse(mockState.estudiantes.map(function(e) {
                return { Identificador: e.ID_Estudiante, Texto: e.Carnet + " - " + e.Nombre };
            }));
        }

        if (url.indexOf('RegistroTutoria/ObtenerEstudianteMatriculaTutoriaPeriodo') >= 0) {
            return successResponse(mockState.estudiantes.map(function(e) {
                return { Identificador: e.ID_Estudiante, Texto: e.Carnet + " - " + e.Nombre };
            }));
        }

        if (url.indexOf('RegistroTutoria/BuscarEstudiantesPorCarnet') >= 0) {
            var carnetB = params.carnet;
            var result = [];
            for (var i = 0; i < mockState.estudiantes.length; i++) {
                if (mockState.estudiantes[i].Carnet.indexOf(String(carnetB)) >= 0) {
                    result.push({ Value: mockState.estudiantes[i].ID_Estudiante, Text: mockState.estudiantes[i].Carnet + " - " + mockState.estudiantes[i].Nombre });
                }
            }
            return successResponse(result);
        }

        if (url.indexOf('RegistroTutoria/BuscarEstudiantesPorNombre') >= 0) {
            var nombreB = params.nombre;
            var result = [];
            for (var i = 0; i < mockState.estudiantes.length; i++) {
                if (mockState.estudiantes[i].Nombre.toLowerCase().indexOf(String(nombreB).toLowerCase()) >= 0) {
                    result.push({ Value: mockState.estudiantes[i].ID_Estudiante, Text: mockState.estudiantes[i].Carnet + " - " + mockState.estudiantes[i].Nombre });
                }
            }
            return successResponse(result);
        }

        // ---- Session state operations ----
        if (url.indexOf('RegistroTutoria/AsignarTutoria') >= 0) {
            try { sessionStorage.setItem('mock_sessionTutoriaId', params.idTutoria); } catch(e) {}
            return successResponse(null);
        }

        if (url.indexOf('RegistroTutoria/DesasignarTutoria') >= 0) {
            try { sessionStorage.removeItem('mock_sessionTutoriaId'); } catch(e) {}
            return successResponse(null);
        }

        if (url.indexOf('RegistroTutoria/DesasignarRegistroTutoria') >= 0) {
            try { sessionStorage.removeItem('mock_sessionRegistroTutoria'); } catch(e) {}
            return successResponse(null);
        }

        if (url.indexOf('RegistroTutoria/ObtenerIdTutoriaRegresar') >= 0) {
            var sid = '';
            try { sid = sessionStorage.getItem('mock_sessionTutoriaId') || ''; } catch(e) {}
            return successResponse(sid);
        }

        if (url.indexOf('RegistroTutoria/AsignarRegistroTutoria') >= 0) {
            try { sessionStorage.setItem('mock_sessionRegistroTutoria', params.IdEstudianteTutoria); } catch(e) {}
            try { sessionStorage.setItem('mock_sessionTutoriaId', params.idTutoria); } catch(e) {}
            return successResponse(null);
        }

        // ---- CRUD operations ----
        if (url.indexOf('RegistroTutoria/CrearTutoria') >= 0) {
            var newId = mockState._nextTutoriaId++;
            var newSemana = null;
            for (var i = 0; i < mockState.semanas.length; i++) {
                if (mockState.semanas[i].ID_Semana === Number(params.idSemana)) {
                    newSemana = mockState.semanas[i];
                    break;
                }
            }
            var newMateriaPeriodo = null;
            for (var i = 0; i < mockState.materiasPeriodo.length; i++) {
                if (mockState.materiasPeriodo[i].ID_MateriaPeriodo === Number(params.idMateriaPeriodo)) {
                    newMateriaPeriodo = mockState.materiasPeriodo[i];
                    break;
                }
            }
            var newMateria = null;
            if (newMateriaPeriodo) {
                for (var i = 0; i < mockState.materias.length; i++) {
                    if (mockState.materias[i].ID_Materia === newMateriaPeriodo.ID_Materia) {
                        newMateria = mockState.materias[i];
                        break;
                    }
                }
            }
            var fechaCreacion = new Date();
            mockState.tutorias.push({
                ID_Tutoria: newId,
                ID_TipoTutoria: Number(params.idTipoTutoria),
                TipoTutoria: "Creada",
                ID_Semana: Number(params.idSemana),
                NumeroSemana: newSemana ? newSemana.NumeroSemana : 1,
                ID_Periodo: newMateriaPeriodo ? newMateriaPeriodo.ID_Periodo : 1,
                ID_Materia: newMateriaPeriodo ? newMateriaPeriodo.ID_Materia : 1,
                ID_MateriaPeriodo: Number(params.idMateriaPeriodo),
                ID_Tutor: Number(params.idTutor),
                Tutor: params.idTutor ? "Tutor #" + params.idTutor : "",
                ID_Sede: newMateriaPeriodo ? newMateriaPeriodo.ID_Sede : 1,
                FechaTutoria: toDateStringDMY(fechaCreacion),
                FechaTutoriaEpoch: "/Date(" + toEpochMs(fechaCreacion) + ")/",
                Materia: newMateria ? newMateria.Codigo + " - " + newMateria.Nombre : ""
            });
            return successResponse(newId);
        }

        if (url.indexOf('RegistroTutoria/BorrarTutoria') >= 0) {
            var idBorrar = Number(params.idTutoria);
            var newArr = [];
            for (var i = 0; i < mockState.tutorias.length; i++) {
                if (mockState.tutorias[i].ID_Tutoria !== idBorrar) {
                    newArr.push(mockState.tutorias[i]);
                }
            }
            mockState.tutorias = newArr;
            return okResponse();
        }

        if (url.indexOf('RegistroTutoria/BorrarEstudianteTutoria') >= 0) {
            var idBorrarET = Number(params.idEstudianteTutoria);
            var newArr = [];
            for (var i = 0; i < mockState.estudiantesTutoria.length; i++) {
                if (mockState.estudiantesTutoria[i].ID_EstudianteTutoria !== idBorrarET) {
                    newArr.push(mockState.estudiantesTutoria[i]);
                }
            }
            mockState.estudiantesTutoria = newArr;
            return okResponse();
        }

        if (url.indexOf('RegistroTutoria/RegistrarEstudianteTutoria') >= 0) {
            var newETId = mockState._nextEstTutoriaId++;
            var estEncontrado = null;
            for (var i = 0; i < mockState.estudiantes.length; i++) {
                if (mockState.estudiantes[i].ID_Estudiante === Number(params.idEstudiante)) {
                    estEncontrado = mockState.estudiantes[i];
                    break;
                }
            }
            if (estEncontrado) {
                mockState.estudiantesTutoria.push({
                    ID_EstudianteTutoria: newETId,
                    ID_Tutoria: Number(params.idTutoria),
                    ID_Estudiante: estEncontrado.ID_Estudiante,
                    Carnet: estEncontrado.Carnet,
                    Nombre: estEncontrado.Nombre,
                    CodDepartamento: estEncontrado.Depto,
                    Estado: "Pendiente",
                    CodSede: estEncontrado.Sede
                });
            }
            return successResponse(newETId);
        }

        // ---- Consultas endpoints ----
        if (url.indexOf('Consultas/ObtenerDepartamentosMatricula') >= 0) {
            return successResponse(mockState.departamentos.map(function(d) {
                return { Identificador: d.Codigo, Texto: d.Codigo + " - " + d.Nombre };
            }));
        }

        if (url.indexOf('Consultas/ObtenerDepartamentosEstudiantes') >= 0) {
            return successResponse(mockState.departamentos.map(function(d) {
                return { Identificador: d.Codigo, Texto: d.Codigo + " - " + d.Nombre };
            }));
        }

        if (url.indexOf('Consultas/ObtenerListadoIndicadorSexo') >= 0) {
            return successResponse(IND_SEXO.map(function(s) {
                return { Identificador: s.Id, Texto: s.Texto };
            }));
        }

        if (url.indexOf('Consultas/ObtenerMateria') >= 0) {
            var uniqueMat = {};
            var result = [];
            for (var i = 0; i < mockState.materias.length; i++) {
                var m = mockState.materias[i];
                if (!uniqueMat[m.Codigo]) {
                    uniqueMat[m.Codigo] = true;
                    result.push({ Identificador: m.Codigo, Texto: m.Codigo + " - " + m.Nombre });
                }
            }
            return successResponse(result);
        }

        if (url.indexOf('Consultas/ObtenerListadoProfesores') >= 0) {
            return successResponse(mockState.profesores.map(function(p) {
                return { Identificador: p.ID_Profesor, Texto: p.Nombre };
            }));
        }

        if (url.indexOf('Consultas/ObtenerRegistroTutoriaDetalle') >= 0) {
            var filtros = params.filtros || params;
            var detalleRows = [];
            for (var i = 0; i < mockState.estudiantesTutoria.length; i++) {
                var et = mockState.estudiantesTutoria[i];
                var tut = null;
                for (var tj = 0; tj < mockState.tutorias.length; tj++) {
                    if (mockState.tutorias[tj].ID_Tutoria === et.ID_Tutoria) {
                        tut = mockState.tutorias[tj];
                        break;
                    }
                }
                if (!tut) continue;
                if (filtros.ID_Periodo && tut.ID_Periodo !== Number(filtros.ID_Periodo)) continue;
                if (filtros.ID_Tutoria && filtros.ID_Tutoria !== null && tut.ID_Tutoria !== Number(filtros.ID_Tutoria)) continue;
                if (filtros.ID_TipoTutoria && filtros.ID_TipoTutoria !== null && tut.ID_TipoTutoria !== Number(filtros.ID_TipoTutoria)) continue;
                if (filtros.ID_EstudianteTutor && filtros.ID_EstudianteTutor !== null && tut.ID_Tutor !== Number(filtros.ID_EstudianteTutor)) continue;
                if (filtros.ID_DepartamentoTutoria && filtros.ID_DepartamentoTutoria !== null && tut.ID_Departamento !== Number(filtros.ID_DepartamentoTutoria)) continue;
                if (filtros.ID_SedeTutoria && filtros.ID_SedeTutoria !== null && tut.ID_Sede !== Number(filtros.ID_SedeTutoria)) continue;
                if (filtros.ID_Semana && filtros.ID_Semana !== null && tut.ID_Semana !== Number(filtros.ID_Semana)) continue;
                var est = null;
                for (var ei = 0; ei < mockState.estudiantes.length; ei++) {
                    if (mockState.estudiantes[ei].ID_Estudiante === et.ID_Estudiante) {
                        est = mockState.estudiantes[ei];
                        break;
                    }
                }
                if (filtros.ID_Estudiante && filtros.ID_Estudiante !== null && est && est.ID_Estudiante !== Number(filtros.ID_Estudiante)) continue;
                if (filtros.IndSexo && filtros.IndSexo !== null && est && est.IndSexo !== Number(filtros.IndSexo)) continue;
                if (filtros.ID_SedeEstudiante && filtros.ID_SedeEstudiante !== null && est && est.ID_Sede !== Number(filtros.ID_SedeEstudiante)) continue;
                if (filtros.ID_DepartamentoEstudiante && filtros.ID_DepartamentoEstudiante !== null && est && est.ID_Departamento !== Number(filtros.ID_DepartamentoEstudiante)) continue;
                if (filtros.ID_EstadoTutoria && filtros.ID_EstadoTutoria !== null && et.ID_EstadoTutoria !== Number(filtros.ID_EstadoTutoria)) continue;
                var per = null;
                for (var pi = 0; pi < mockState.periodos.length; pi++) {
                    if (mockState.periodos[pi].ID_Periodo === tut.ID_Periodo) { per = mockState.periodos[pi]; break; }
                }
                var matTut = null;
                for (var mi = 0; mi < mockState.materias.length; mi++) {
                    if (mockState.materias[mi].ID_Materia === tut.ID_Materia) { matTut = mockState.materias[mi]; break; }
                }
                var deptoTut = null;
                for (var di = 0; di < mockState.departamentos.length; di++) {
                    if (matTut && mockState.departamentos[di].Codigo === matTut.Depto) { deptoTut = mockState.departamentos[di]; break; }
                }
                if (filtros.CodigoMateriaTutoria && filtros.CodigoMateriaTutoria !== null && matTut && matTut.Codigo !== filtros.CodigoMateriaTutoria) continue;
                var sedeTut = null;
                for (var si = 0; si < mockState.sedes.length; si++) {
                    if (mockState.sedes[si].ID_Sede === tut.ID_Sede) { sedeTut = mockState.sedes[si]; break; }
                }
                if (filtros.ID_SedeRegistrada && filtros.ID_SedeRegistrada !== null && tut.ID_Sede !== Number(filtros.ID_SedeRegistrada)) continue;

                detalleRows.push({
                    Periodo: per ? per.Descripcion : "",
                    ID_Tutoria: tut.ID_Tutoria,
                    TipoTutoria: tut.TipoTutoria || "Grupal",
                    CarnetTutor: "",
                    Tutor: tut.Tutor,
                    CodigoDepartamentoTutoria: deptoTut ? deptoTut.Codigo : "",
                    CodigoMateriaTutoria: matTut ? matTut.Codigo : "",
                    MateriaTutoria: matTut ? matTut.Nombre : "",
                    CodigoSedeTutoria: sedeTut ? sedeTut.Codigo : "",
                    NumeroSemana: tut.NumeroSemana || 1,
                    FechaTutoria: tut.FechaTutoria,
                    CreadoPor: "generator",
                    FechaCreacionTutoria: "/Date(1700000000000)/",
                    CarnetEstudiante: est ? est.Carnet : "",
                    Estudiante: et.Nombre,
                    Email: est ? est.Email : "",
                    Sexo: est ? (est.IndSexo === 1 ? "MASCULINO" : "FEMENINO") : "",
                    CodigoSedeEstudiante: est ? est.Sede : "",
                    DepartamentoEstudiante: et.CodDepartamento || "",
                    EstadoAsistencia: et.Estado,
                    CodigoMateriaRegistrada: matTut ? matTut.Codigo : "",
                    MateriaRegistrada: matTut ? matTut.Nombre : "",
                    CodigoSedeRegistrada: sedeTut ? sedeTut.Codigo : "",
                    RegistradaPor: "generator",
                    FechaRegistroEstudiante: "/Date(1700000000000)/",
                    ActualizadoPor: "generator",
                    FechaUltimaActualizacion: "/Date(1700000000000)/"
                });
            }
            return successResponse(detalleRows);
        }

        if (url.indexOf('Consultas/ObtenerCantidadConsultas') >= 0) {
            var filtrosC = params.filtros || params;
            var cantRows = [];
            for (var i = 0; i < mockState.matriculas.length; i++) {
                var mRow = mockState.matriculas[i];
                var tutRow = mockState.tutorias[i % mockState.tutorias.length];
                if (!tutRow) continue;
                if (filtrosC.ID_Periodo && tutRow.ID_Periodo !== Number(filtrosC.ID_Periodo)) continue;
                if (filtrosC.ID_SedeTutoria && filtrosC.ID_SedeTutoria !== null && tutRow.ID_Sede !== Number(filtrosC.ID_SedeTutoria)) continue;
                if (filtrosC.ID_TipoTutoria && filtrosC.ID_TipoTutoria !== null && tutRow.ID_TipoTutoria !== Number(filtrosC.ID_TipoTutoria)) continue;
                if (filtrosC.ID_Profesor && filtrosC.ID_Profesor !== null && tutRow.ID_Tutor !== Number(filtrosC.ID_Profesor)) continue;
                var deptoT = null;
                for (var di = 0; di < mockState.departamentos.length; di++) {
                    if (tutRow.ID_Departamento === mockState.departamentos[di].ID_Departamento) {
                        deptoT = mockState.departamentos[di];
                        break;
                    }
                }
                var matT = null;
                for (var mi = 0; mi < mockState.materias.length; mi++) {
                    if (mockState.materias[mi].ID_Materia === tutRow.ID_Materia) {
                        matT = mockState.materias[mi];
                        break;
                    }
                }
                if (filtrosC.ID_DepartamentoTutoria && filtrosC.ID_DepartamentoTutoria !== null && deptoT && deptoT.ID_Departamento !== Number(filtrosC.ID_DepartamentoTutoria)) continue;
                if (filtrosC.CodigoMateriaTutoria && filtrosC.CodigoMateriaTutoria !== null && matT && matT.Codigo !== filtrosC.CodigoMateriaTutoria) continue;
                cantRows.push({
                    Periodo: tutRow.Periodo || "1 S 2025",
                    Carnet: mRow.Carnet,
                    Nombre: mRow.Estudiante,
                    Consultas: mRow.Consultas || randInt(1, 8),
                    TipoTutoria: tutRow.TipoTutoria || "Grupal",
                    Telefono: mRow.Telefono || "2222-3333",
                    Email: mRow.Email || "estudiante@estudiantec.cr",
                    NumeroGrupo: mRow.NumeroGrupo || 1,
                    Rn: mRow.Rn || randInt(1, 100),
                    IdMateriaRegistrada: mRow.Codigo,
                    MateriaRegistrada: mRow.Materia,
                    IdDeptoRegistrado: deptoT ? deptoT.Codigo : "",
                    DepartamentoRegistrado: deptoT ? deptoT.Nombre : "",
                    IdSedeRegistrada: tutRow.CodSede || "CA",
                    Profesor: tutRow.Tutor,
                    IdMateriaTutoria: matT ? matT.Codigo : "",
                    MateriaTutoria: matT ? matT.Nombre : "",
                    IdDeptoTutoria: deptoT ? deptoT.Codigo : "",
                    DepartamentoTutoria: deptoT ? deptoT.Nombre : "",
                    IdSedeTutoria: tutRow.CodSede || "CA"
                });
            }
            return successResponse(cantRows);
        }

        if (url.indexOf('Consultas/ObtenerMatriculaEstudiante') >= 0) {
            var carnetM = params.carnet;
            var periodoM = params.idPeriodo;
            var result = [];
            for (var i = 0; i < mockState.matriculas.length; i++) {
                var row = mockState.matriculas[i];
                if (carnetM && row.Carnet !== String(carnetM)) continue;
                if (periodoM) {
                    var perM = null;
                    for (var pi = 0; pi < mockState.periodos.length; pi++) {
                        if (mockState.periodos[pi].ID_Periodo === Number(periodoM)) {
                            perM = mockState.periodos[pi];
                            break;
                        }
                    }
                    if (perM && row.Periodo !== perM.Descripcion) continue;
                }
                result.push(row);
            }
            return successResponse(result);
        }

        // Not matched - return error
        return errorResponse("Endpoint no mockeado: " + url, -1);
    }

    // ===== OVERRIDE $.ajax =====
    var originalAjax = $.ajax.bind($);

    $.ajax = function(settings) {
        if (typeof settings === 'string') {
            settings = { url: settings };
        }

        var url = settings.url || (settings.data && settings.data.url) || '';
        var method = (settings.type || 'GET').toUpperCase();
        var dataStr = '';

        if (settings.data) {
            if (typeof settings.data === 'string') {
                dataStr = settings.data;
            } else if (typeof settings.data === 'object') {
                try { dataStr = JSON.stringify(settings.data); } catch(e) { dataStr = String(settings.data); }
            }
        }

        // Only intercept calls to our backend
        if (url.indexOf('RegistroTutoria/') >= 0 || url.indexOf('Consultas/') >= 0) {
            var response = handleRequest(url, method, dataStr);
            var successCallback = settings.success;
            var errorCallback = settings.error;
            var completeCallback = settings.complete;

            var isAsync = settings.async !== false;

            function respond() {
                if (successCallback) {
                    successCallback(response, 'success', { responseJSON: response });
                }
                if (completeCallback) {
                    completeCallback({ responseJSON: response }, 'success');
                }
            }

            if (isAsync) {
                setTimeout(respond, 100 + Math.random() * 200);
            } else {
                respond();
            }

            return;
        }

        // Pass through for non-mocked endpoints
        return originalAjax(settings);
    };

    console.log('[Mock] Mock API initialized. Intercepting all backend calls.');
})();

// Global handler for generic confirmation modal — closes modal + clears focus
function BorrarTutoriaConfirmado() {
    if (typeof LimpiarFocus === 'function') LimpiarFocus();
    $('#popConfirmacion').modal('hide');
}
