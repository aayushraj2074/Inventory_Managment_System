import Product from '../models/product.js';

export const createProduct = async (req, res)=>{
    const { name, sku, category, quantity, price, description}=req.body;
    try{
        const product = new Product({
            name,
            sku,
            category,
            quantity,
            price,
            description,
            createdBy: req.user._id
        });
        const saved = await product.save();
        res.status(201).json(saved);
    }catch (err){
        res.status(400).json({message : err.message});
    }
};

export const getProducts = async (req,res)=>{
    try{
        const product = await Product.find({createdBy: req.user._id});
        res.json(product);
    }catch (err){
        res.status(500).json({message : err.message});
    }
};

export const updateProduct = async (req, res) => {
  try {
    const updated = await Product.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user._id },
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id
    });
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};