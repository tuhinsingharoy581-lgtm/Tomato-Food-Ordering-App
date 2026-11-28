import React, { useContext, useEffect, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../Context/StoreContext'
import phonepeQr from '../../assets/phonepe_qr.jpg';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

const PlaceOrder = () => {

    const [data, setData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zipcode: "",
        country: "",
        phone: ""
    })
    const [showQrModal, setShowQrModal] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const { getTotalCartAmount, token, food_list, cartItems, url, setCartItems } = useContext(StoreContext);

    const navigate = useNavigate();

    const onChangeHandler = (event) => {
        const name = event.target.name
        const value = event.target.value
        setData(data => ({ ...data, [name]: value }))
    }

    const openPaymentModal = (e) => {
        e.preventDefault();
        setShowQrModal(true);
    }

    const confirmUpiOrder = async () => {
        setSubmitting(true);
        try {
            let orderItems = [];
            food_list.forEach((item) => {
                if (cartItems[item._id] > 0) {
                    orderItems.push({ ...item, quantity: cartItems[item._id] });
                }
            });
            let orderData = {
                address: data,
                items: orderItems,
                amount: getTotalCartAmount() + 5,
                paymentMethod: "upi",
            };
            let response = await axios.post(url + "/api/order/place", orderData, { headers: { token } });
            if (response.data.success) {
                setCartItems({});
                setShowQrModal(false);
                toast.success("Order received! Thank you for your payment.");
                navigate('/myorders');
            } else {
                toast.error(response.data.message || "Something Went Wrong");
            }
        } catch (error) {
            toast.error("Could not place order. Please try again.");
        } finally {
            setSubmitting(false);
        }
    }

    useEffect(() => {
        if (!token) {
            toast.error("to place an order sign in first")
            navigate('/cart')
        }
        else if (getTotalCartAmount() === 0) {
            navigate('/cart')
        }
    }, [token])

    const totalAmount = getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 5;

    return (
        <>
            <form onSubmit={openPaymentModal} className='place-order'>
                <div className="place-order-left">
                    <p className='title'>Delivery Information</p>
                    <div className="multi-field">
                        <input type="text" name='firstName' onChange={onChangeHandler} value={data.firstName} placeholder='First name' required />
                        <input type="text" name='lastName' onChange={onChangeHandler} value={data.lastName} placeholder='Last name' required />
                    </div>
                    <input type="email" name='email' onChange={onChangeHandler} value={data.email} placeholder='Email address' required />
                    <input type="text" name='street' onChange={onChangeHandler} value={data.street} placeholder='Street' required />
                    <div className="multi-field">
                        <input type="text" name='city' onChange={onChangeHandler} value={data.city} placeholder='City' required />
                        <input type="text" name='state' onChange={onChangeHandler} value={data.state} placeholder='State' required />
                    </div>
                    <div className="multi-field">
                        <input type="text" name='zipcode' onChange={onChangeHandler} value={data.zipcode} placeholder='Zip code' required />
                        <input type="text" name='country' onChange={onChangeHandler} value={data.country} placeholder='Country' required />
                    </div>
                    <input type="text" name='phone' onChange={onChangeHandler} value={data.phone} placeholder='Phone' required />
                </div>
                <div className="place-order-right">
                    <div className="cart-total">
                        <h2>Cart Totals</h2>
                        <div>
                            <div className="cart-total-details"><p>Subtotal</p><p>₹{getTotalCartAmount()}</p></div>
                            <hr />
                            <div className="cart-total-details"><p>Delivery Fee</p><p>₹{getTotalCartAmount() === 0 ? 0 : 5}</p></div>
                            <hr />
                            <div className="cart-total-details"><b>Total</b><b>₹{totalAmount}</b></div>
                        </div>
                    </div>
                    <button className='place-order-submit' type='submit'>Proceed To Payment</button>
                </div>
            </form>

            {showQrModal && (
                <div className='upi-modal-backdrop' role='dialog' aria-modal='true' aria-label='PhonePe Payment'>
                    <div className='upi-modal'>
                        <div className='upi-modal-header'>
                            <h3>Pay with PhonePe</h3>
                            <p className='upi-modal-amount'>Amount to Pay: <b>₹{totalAmount}</b></p>
                        </div>
                        <div className='upi-qr-wrap'>
                            <img src={phonepeQr} alt='PhonePe QR Code - TUHIN SINGHA ROY' className='upi-qr-img' />
                        </div>
                        <p className='upi-modal-note'>Scan the QR code using PhonePe or any UPI app, then click confirm below.</p>
                        <div className='upi-modal-actions'>
                            <button
                                type='button'
                                className='upi-confirm-btn'
                                onClick={confirmUpiOrder}
                                disabled={submitting}
                            >
                                {submitting ? "Confirming..." : "I Have Paid — Confirm Order"}
                            </button>
                            <button
                                type='button'
                                className='upi-cancel-btn'
                                onClick={() => setShowQrModal(false)}
                                disabled={submitting}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default PlaceOrder
