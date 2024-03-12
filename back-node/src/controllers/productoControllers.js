const { response } = require('express');
const Product = require('../models/Product');
const path = require('path');
const fs = require('fs/promises');


const createProduct = async (req, res = response) => {
    //console.log(req.body)
    const {
        title,
        ephitet,        
        prize,
        stock,
        isPromotion,
        category,
        tipo,
        subType,
        amount,
        favorite,
        stars,
        origins,
        cookTime,
    } = req.body;
   const imgDirectory=(req.file == undefined)? `${process.env.SERVER}/img/uploads/no-image.png`  : `${process.env.SERVER}/img/uploads/` + req.file.filename;
    try {
        // Verificar si el producto ya existe
        const existingProduct = await Product.findOne({ title });

        if (existingProduct) {
            return res.status(400).json({
                ok: false,
                msg: 'El producto ya existe con ese nombre',
            });
        }

        // Crear un nuevo producto
        const newProduct = new Product({
            title,
            ephitet,
            imgDirectory,
            prize,
            amount,
            isPromotion,
            category,
            tipo,
            subType,
            stock,
            favorite,
            stars,
            origins,
            cookTime,
        });

        // Guardar el producto en la base de datos
        await newProduct.save();

        return res.status(201).json({
            ok: true,
            msg: 'Producto creado exitosamente',
            product: newProduct,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const getAllProducts = async (req, res = response) => {
    try {
        const products = await Product.find().populate({
            path:'category',
        model:'Category'})

        return res.status(200).json({
            ok: true,
            msg: 'Productos encontrados',
            products,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const getProductById = async (req, res = response) => {
    const { id } = req.params;
    try {
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                ok: false,
                msg: 'El producto no existe',
            });
        }

        return res.status(200).json({
            ok: true,
            msg: 'Producto encontrado',
            product,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const updateProduct = async (req, res = response) => {
    const { id } = req.params;
    
    try {
        // Obtener la ruta de la imagen si se proporciona
        const imgDirectory=(req.file == undefined)? `${process.env.SERVER}/img/uploads/no-image.png`  : `${process.env.SERVER}/img/uploads/` + req.file.filename;

        // Obtener el producto actual antes de la actualización
        const productBeforeUpdate = await Product.findById(id);

        // Actualizar el producto, incluyendo la imagen si se proporciona
        const product = await Product.findByIdAndUpdate(id, { ...req.body, imgDirectory }, { new: true });

        if (!product) {
            return res.status(404).json({
                ok: false,
                msg: 'El producto no existe',
            });
        }

        // Eliminar la imagen antigua del almacenamiento si se proporciona una nueva imagen
        if (req.file && productBeforeUpdate.imgDirectory) {
            let currentUrl = process.env.SERVER || ''; // Asegúrate de que currentUrl tenga un valor
            const oldImagePath = path.resolve('./src/public' + productBeforeUpdate.imgDirectory.replace(new RegExp(`^${currentUrl}`), ''));
            if(!oldImagePath.endsWith('no-image.png')){
                await fs.unlink(oldImagePath);
            };
        }
        return res.status(200).json({
            ok: true,
            msg: 'Producto actualizado',
            product,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const deleteProduct = async (req, res = response) => {
    const { id } = req.params;

    try {
        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({
                ok: false,
                msg: 'El producto no existe',
            });
        }

        if (product.imgDirectory) {
            let currentUrl = process.env.SERVER || ''; // Asegúrate de que currentUrl tenga un valor
            const imagePath = path.resolve('./src/public' + product.imgDirectory.replace(new RegExp(`^${currentUrl}`), ''));
            if(!imagePath.endsWith('no-image.png')){
                await fs.unlink(imagePath);
            };
        }

        return res.status(200).json({
            ok: true,
            msg: 'Producto eliminado',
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
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
};
