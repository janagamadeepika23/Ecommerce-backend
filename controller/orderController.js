import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET);


const placeOrder=async (req,res)=>{
    console.log('place order function is working')
    const product=await stripe.products.create({
        name:"Product1"
    })
    
    if(product){
        var price=await stripe.prices.create({
            product:`${product.id}`,
            unit_amount: 100 * 100,
            currency:'inr',
        })
    }
    if(price.id){
     
        var session=await stripe.checkout.sessions.create({
            line_items: [
                {
                    price: `${price.id}`,
                    quantity:1,


                }
            ],
            mode:'payment',
            success_url: 'https://cdn-icons-png.flaticon.com/512/5290/5290058.png',
            cancel_url: 'https://cdn-icons-png.flaticon.com/512/753/753345.png',
            customer_email:'E-commerce@gmail.com'


        })
    }
    res.json(session)



}


export {placeOrder}