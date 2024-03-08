const { response } = require('express');
const Category = require('../models/Category');

const createCategory = async (req, res = response) => {
    const { name, types } = req.body;

    try {
        // Verificar si la categoría ya existe
        const existingCategory = await Category.findOne({ name });

        if (existingCategory) {
            return res.status(400).json({
                ok: false,
                msg: 'La categoría ya existe con ese nombre',
            });
        }

        // Crear una nueva categoría
        const newCategory = new Category({ name, types });

        // Guardar la categoría en la base de datos
        await newCategory.save();

        return res.status(201).json({
            ok: true,
            msg: 'Categoría creada exitosamente',
            category: newCategory,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const getAllCategories = async (req, res = response) => {
    try {
        const categories = await Category.find().populate({
            path: 'types', // Nombre del campo que contiene las referencias a los tipos
            model: 'Type', // Nombre del modelo de los tipos
            populate: {
                path: 'subTypes', // Nombre del campo que contiene las referencias a los subtipos
                model: 'SubType', // Nombre del modelo de los subtipos
            }
        }); // Para poblar la referencia a los tipos

        return res.status(200).json({
            ok: true,
            msg: 'Categorías encontradas',
            categories,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const getCategoryById = async (req, res = response) => {
    const { id } = req.params;
    try {
        const category = await Category.findById(id).populate('types'); // Para poblar la referencia a los tipos

        if (!category) {
            return res.status(404).json({
                ok: false,
                msg: 'La categoría no existe',
            });
        }

        return res.status(200).json({
            ok: true,
            msg: 'Categoría encontrada',
            category,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const updateCategory = async (req, res = response) => {
    const { id } = req.params;

    try {
        const category = await Category.findByIdAndUpdate(id, req.body, { new: true });

        if (!category) {
            return res.status(404).json({
                ok: false,
                msg: 'La categoría no existe',
            });
        }

        return res.status(200).json({
            ok: true,
            msg: 'Categoría actualizada',
            category,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const deleteCategory = async (req, res = response) => {
    const { id } = req.params;

    try {
        const category = await Category.findByIdAndDelete(id);

        if (!category) {
            return res.status(404).json({
                ok: false,
                msg: 'La categoría no existe',
            });
        }

        return res.status(200).json({
            ok: true,
            msg: 'Categoría eliminada',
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
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
};
