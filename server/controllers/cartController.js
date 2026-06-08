import Cart from "../models/cartModel.js";

export const addToCart = async (req, res) => {

  try {

    const { productId } = req.body;

    // logged in user id from middleware
    const userId = req.user.id;

    // check if product already exists in cart
    const existingCart = await Cart.findOne({

      user: userId,

      product: productId

    });

    // if already exists increase quantity
    if (existingCart) {

      existingCart.quantity += 1;

      await existingCart.save();

      return res.json(existingCart);

    }

    // create new cart item
    const cart = await Cart.create({

      user: userId,

      product: productId,

      quantity: 1

    });

    res.status(201).json(cart);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

};
export const getCart=async(req,res)=>{
  try{
    const userId=req.user.id;
    const cartItems=await Cart.find({
      user:userId
    }).populate("product");
    res.json(cartItems);
  }catch(error){
    console.log(error);
    res.status(500).json({
      message:"Server Error"
    });
  }
};
export const removeFromCart = async (req, res) => {

  try {

    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {

      return res.status(404).json({
        message: "Cart item not found"
      });

    }

    await cartItem.deleteOne();

    res.json({
      message: "Item removed from cart"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

};