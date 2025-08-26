import Shop from '../models/shop.model.js';

// Create a new shop
const createShop = async (req, res) => {
  try {
    const shopData = req.body;
    const newShop = new Shop(shopData);
    const savedShop = await newShop.save();
    res.status(201).json({
      success: true,
      message: 'Shop created successfully',
      data: savedShop
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating shop',
      error: error.message
    });
  }
};

// Get all shops
const getAllShops = async (req, res) => {
  try {
    const shops = await Shop.find();
    res.status(200).json({
      success: true,
      message: 'Shops retrieved successfully',
      data: shops
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving shops',
      error: error.message
    });
  }
};

// Get shop by ID
const getShopById = async (req, res) => {
  try {
    const { id } = req.params;
    const shop = await Shop.findById(id);
    
    if (!shop) {
      return res.status(404).json({
        success: false,
        message: 'Shop not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Shop retrieved successfully',
      data: shop
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving shop',
      error: error.message
    });
  }
};

// Update shop
const updateShop = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const updatedShop = await Shop.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!updatedShop) {
      return res.status(404).json({
        success: false,
        message: 'Shop not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Shop updated successfully',
      data: updatedShop
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating shop',
      error: error.message
    });
  }
};

// Delete shop
const deleteShop = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedShop = await Shop.findByIdAndDelete(id);
    
    if (!deletedShop) {
      return res.status(404).json({
        success: false,
        message: 'Shop not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Shop deleted successfully',
      data: deletedShop
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting shop',
      error: error.message
    });
  }
};

export {
  createShop,
  getAllShops,
  getShopById,
  updateShop,
  deleteShop
};

