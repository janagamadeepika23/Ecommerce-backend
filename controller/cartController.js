import userModel from "../models/usermodel.js";


const addToCart = async (req, res) => {
  try {
    const userId = req.userId;         
    const { itemId, quantity } = req.body;

    if (!itemId) {
      return res.status(400).json({ success: false, message: "itemId required" });
    }

    const userData = await userModel.findById(userId);
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    let cartData = userData.cartData || {};

    if (!cartData[itemId]) {
      cartData[itemId] = quantity || 1;
    } else {
      cartData[itemId] += quantity || 1;
    }

    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({ success: true, message: "Added to cart", cartData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};


const removeFromCart = async (req, res) => {
  try {
    const userId = req.userId;        
    const { itemId } = req.body;

    const userData = await userModel.findById(userId);
    let cartData = userData.cartData || {};

    if (cartData[itemId] && cartData[itemId] > 0) {
      cartData[itemId] -= 1;
    }

    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({ success: true, message: "Removed From Cart", cartData });
  } catch (e) {
    console.log(e);
    res.json({ success: false, message: "Error" });
  }
};


const getCart = async (req, res) => {
  try {
    const userId = req.userId;        

    const userData = await userModel.findById(userId);
    const cartData = userData.cartData || {};

    res.json({ success: true, cartData });
  } catch (e) {
    console.log(e);
    res.json({ success: false, message: "Error" });
  }
};

export { addToCart, removeFromCart, getCart };
