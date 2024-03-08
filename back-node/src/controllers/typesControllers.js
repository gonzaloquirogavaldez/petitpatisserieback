const { response } = require('express');
const Type = require('../models/Types');

const createType = async (req, res = response) => {
    const { typeName, subTypes } = req.body;

    try {
        // Verificar si el tipo ya existe
        const existingType = await Type.findOne({ typeName });

        if (existingType) {
            return res.status(400).json({
                ok: false,
                msg: 'El tipo ya existe con ese nombre',
            });
        }

        // Crear un nuevo tipo
        const newType = new Type({ typeName, subTypes });

        // Guardar el tipo en la base de datos
        await newType.save();

        return res.status(201).json({
            ok: true,
            msg: 'Tipo creado exitosamente',
            type: newType,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const getAllTypes = async (req, res = response) => {
    try {
        const types = await Type.find().populate('subTypes'); // Para poblar la referencia a los subtipos

        return res.status(200).json({
            ok: true,
            msg: 'Tipos encontrados',
            types,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const getTypeById = async (req, res = response) => {
    const { id } = req.params;
    try {
        const type = await Type.findById(id).populate('subTypes'); // Para poblar la referencia a los subtipos

        if (!type) {
            return res.status(404).json({
                ok: false,
                msg: 'El tipo no existe',
            });
        }

        return res.status(200).json({
            ok: true,
            msg: 'Tipo encontrado',
            type,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const updateType = async (req, res = response) => {
    const { id } = req.params;

    try {
        const type = await Type.findByIdAndUpdate(id, req.body, { new: true });

        if (!type) {
            return res.status(404).json({
                ok: false,
                msg: 'El tipo no existe',
            });
        }

        return res.status(200).json({
            ok: true,
            msg: 'Tipo actualizado',
            type,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const deleteType = async (req, res = response) => {
    const { id } = req.params;

    try {
        const type = await Type.findByIdAndDelete(id);

        if (!type) {
            return res.status(404).json({
                ok: false,
                msg: 'El tipo no existe',
            });
        }

        return res.status(200).json({
            ok: true,
            msg: 'Tipo eliminado',
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

module.exports = {
    createType,
    getAllTypes,
    getTypeById,
    updateType,
    deleteType,
};