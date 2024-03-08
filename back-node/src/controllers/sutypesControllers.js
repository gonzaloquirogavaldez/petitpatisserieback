const { response } = require('express');
const SubType = require('../models/Subtypes');

const createSubType = async (req, res = response) => {
    const { subTypeName } = req.body;

    try {
        // Verificar si el subtipo ya existe
        const existingSubType = await SubType.findOne({ subTypeName });

        if (existingSubType) {
            return res.status(400).json({
                ok: false,
                msg: 'El subtipo ya existe con ese nombre',
            });
        }

        // Crear un nuevo subtipo
        const newSubType = new SubType(req.body);

        // Guardar el subtipo en la base de datos
        await newSubType.save();

        return res.status(201).json({
            ok: true,
            msg: 'Subtipo creado exitosamente',
            subType: newSubType,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const getAllSubTypes = async (req, res = response) => {
    try {
        const subTypes = await SubType.find();

        return res.status(200).json({
            ok: true,
            msg: 'Subtipos encontrados',
            subTypes,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const getSubTypeById = async (req, res = response) => {
    const { id } = req.params;
    try {
        const subType = await SubType.findById(id);

        if (!subType) {
            return res.status(404).json({
                ok: false,
                msg: 'El subtipo no existe',
            });
        }

        return res.status(200).json({
            ok: true,
            msg: 'Subtipo encontrado',
            subType,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const updateSubType = async (req, res = response) => {
    const { id } = req.params;

    try {
        const subType = await SubType.findByIdAndUpdate(id, req.body, { new: true });

        if (!subType) {
            return res.status(404).json({
                ok: false,
                msg: 'El subtipo no existe',
            });
        }

        return res.status(200).json({
            ok: true,
            msg: 'Subtipo actualizado',
            subType,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const deleteSubType = async (req, res = response) => {
    const { id } = req.params;

    try {
        const subType = await SubType.findByIdAndDelete(id);

        if (!subType) {
            return res.status(404).json({
                ok: false,
                msg: 'El subtipo no existe',
            });
        }

        return res.status(200).json({
            ok: true,
            msg: 'Subtipo eliminado',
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
    createSubType,
    getAllSubTypes,
    getSubTypeById,
    updateSubType,
    deleteSubType,
};