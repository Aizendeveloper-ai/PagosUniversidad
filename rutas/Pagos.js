const express = require('express');
const router = express.Router();

let pagosRegistrados = [];

router.post('/', (req, res) => {
    const {
        nombre,
        documento,
        correo,
        curso,
        valor_pagado
    } = req.body;

    if (!nombre || !documento || !correo || !curso || !valor_pagado) {
        return res.status(400).json({
            ok: false,
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    const nuevoPago = {
        nombre,
        documento,
        correo,
        curso,
        valor_pagado,
        estado_pago: 'Pagado'
    };

    pagosRegistrados.push(nuevoPago);

    res.json({
        ok: true,
        mensaje: `Pago registrado correctamente para ${nombre}`
    });
});
router.post('/bienvenida', (req, res) => {
    const { nombre } = req.body;

    res.json({
        mensaje: `Bienvenido al campus virtual ${nombre}`
    });
}); 
//ejemplo : http://localhost:3000/pagos/consultar/1091273273
router.get('/consultar/:documento', (req, res) => {
    const documento = req.params.documento;

    const estudiante = pagosRegistrados.find(
        pago => pago.documento === documento
    );

    if (estudiante) {
        res.json({
            ok: true,
            mensaje: 'Pago encontrado',
            datos: estudiante
        });
    } else {
        res.json({
            ok: false,
            mensaje: 'No se encontró pago registrado'
        });
    }
});
/*
//ejemplo : http://localhost:3000/pagos/actualizar/1091273273
router.put('/actualizar/:documento', (req, res) => {

    const documento = req.params.documento;
    const { estado_pago } = req.body;

    const estudiante = pagosRegistrados.find(
        pago => pago.documento === documento
    );

    if (!estudiante) {
        return res.json({
            ok: false,
            mensaje: 'Estudiante no encontrado'
        });
    }

    estudiante.estado_pago = estado_pago;

    res.json({
        ok: true,
        mensaje: 'Estado de pago actualizado',
        datos: estudiante
    });
});

//ejemplo : http://localhost:3000/pagos/eliminar/1091273273
router.delete('/eliminar/:documento', (req, res) => {

    const documento = req.params.documento;

    const index = pagosRegistrados.findIndex(
        pago => pago.documento === documento
    );

    if (index === -1) {
        return res.json({
            ok: false,
            mensaje: 'Pago no encontrado'
        });
    }

    pagosRegistrados.splice(index, 1);

    res.json({
        ok: true,
        mensaje: 'Pago eliminado correctamente'
    });
});*/

module.exports = router;