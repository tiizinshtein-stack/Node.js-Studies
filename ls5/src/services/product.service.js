import productModel from "../models/product.model.js";


export const createProduct = async (data, file) => {

    if (Number(data.price) < 10)
        throw new Error('the price must be at least 10 nis');
    if (!file)
        throw new Error('must attach image');
    const imagePath = '/uploads/' + file.filename;
    const newProduct = await productModel.create({
        name: data.name, price: data.price, description: data.description, imagePath: imagePath
    });
    return newProduct;

}

export const getActiveProducts = async () => {
    const activeProducts = await productModel.find({ isActive: true });
    return activeProducts;
}

export const deactivateProduct = async (id) => {
    const deactivedProduct = await productModel.findByIdAndUpdate(
        id,                          // איזה מסמך
        { isActive: false },              // מה לשנות
        { returnDocument: 'after' }  // להחזיר את המסמך אחרי העדכון
    );
    return deactivedProduct;
}
